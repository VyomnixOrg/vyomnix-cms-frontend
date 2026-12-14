"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FieldBuilder } from "@/features/content/FieldBuilder";
import { useToast } from "@/common/components/ToastProvider";
import { slugFromText } from "@/common/utils/identifiers";
import { createType, listTypes, type ContentType, type Field } from "@/features/content/api";
import styles from "@/features/content/content-models.module.css";

export default function NewContentModelPage() {
  const showToast = useToast();
  const router = useRouter();
  const [models, setModels] = useState<ContentType[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [description, setDescription] = useState("");
  const [mode, setMode] = useState<"single" | "collection">("collection");
  const [fields, setFields] = useState<Field[]>([{ key: "title", label: "Title", type: "text", required: true, config: {} }]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { void listTypes().then(setModels).catch(error => setError(error.message)); }, []);

  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    const normalized = fields.map(field => ({ ...field, key: field.key.trim(), label: field.label.trim() }));
    if (!name.trim()) { setError("Enter a model name."); return; }
    if (new Set(normalized.map(field => field.key)).size !== normalized.length) { setError("Each field needs a unique API key."); return; }
    if (normalized.some(field => !field.label || !/^[a-z][a-zA-Z0-9]*$/.test(field.key))) { setError("Give every field a label and a camelCase API key."); return; }
    if (normalized.some(field => (field.type === "enum" || (field.type === "array" && field.config?.itemType === "enum")) && (!field.config?.options?.length || field.config.options.some(option => !option.trim())))) { setError("Add a value for each enum option, separated by commas."); return; }
    setBusy(true);
    try {
      const model = await createType({ name: name.trim(), description: description.trim(), slug: slug.trim(), mode, fields: normalized });
      showToast("Content model created.");
      router.replace(`/content/${model.id}`);
    } catch (error) { const message = error instanceof Error ? error.message : "Could not create model"; setError(message); showToast(message, "error"); }
    finally { setBusy(false); }
  }
  return <div className={styles.page}><header><p className={styles.eyebrow}>Content Models</p><h1>Create a model</h1><p className={styles.introduction}>Define the API shape before authors create entries.</p></header>
    <form className={styles.form} onSubmit={submit} aria-label="Create a content model">
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.formDetails}>
        <label>Model name<input required value={name} onChange={event => { setName(event.target.value); if (!slugEdited) setSlug(slugFromText(event.target.value)); }} placeholder="Blog Posts" /></label>
        <label>API ID<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug} onChange={event => { setSlugEdited(true); setSlug(event.target.value); }} placeholder="blog-posts" aria-describedby="api-id-help" /><small id="api-id-help">Generated from the model name. You can change it.</small></label>
        <label className={styles.description}>Description<textarea rows={4} value={description} onChange={event => setDescription(event.target.value)} placeholder="Explain how authors should use this model" /></label>
        <label className={styles.structure}>Structure<select value={mode} onChange={event => setMode(event.target.value as typeof mode)}><option value="collection">Collection — many entries</option><option value="single">Single entry — one entry</option></select></label>
      </div>
      <FieldBuilder fields={fields} onChange={setFields} models={models} appearance="model" />
      <div className={styles.formActions}><button type="submit" className={styles.primaryButton} disabled={busy}>{busy ? "Creating…" : "Create model"}</button><Link href="/content" className={styles.secondaryButton}>Cancel</Link></div>
    </form>
  </div>;
}
