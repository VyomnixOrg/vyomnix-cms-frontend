"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { createType, listTypes, type ContentType, type Field } from "@/features/content/api";
import { FieldBuilder } from "@/features/content/FieldBuilder";

const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export default function ContentPage() {
  const [types, setTypes] = useState<ContentType[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(""); const [slug, setSlug] = useState("");
  const [mode, setMode] = useState<"single" | "collection">("collection");
  const [fields, setFields] = useState<Field[]>([{ key: "title", label: "Title", type: "text", required: true }]);
  const [error, setError] = useState(""); const [saving, setSaving] = useState(false);
  useEffect(() => { listTypes().then(setTypes).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  async function create(event: React.FormEvent) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const item = await createType({ name, slug, mode, fields });
      setTypes(current => [...current, item]); setName(""); setSlug("");
      setFields([{ key: "title", label: "Title", type: "text", required: true }]);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not create content type"); }
    finally { setSaving(false); }
  }
  return <div className="space-y-8">
    <header><h1 className="text-3xl font-semibold">Content types</h1><p className="text-sm text-muted-foreground">Define what this client can publish.</p></header>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <section className="space-y-3"><h2 className="text-xl font-medium">Your types</h2>
      {loading ? <p>Loading…</p> : types.length ? <div className="grid gap-3 sm:grid-cols-2">{types.map(type => <Link key={type.id} href={`/content/${type.id}`} className="rounded-lg border p-4 hover:bg-muted"><strong>{type.name}</strong><p className="text-sm text-muted-foreground">{type.slug} · {type.mode}</p></Link>)}</div> : <p className="text-sm text-muted-foreground">No content types yet.</p>}
    </section>
    <form onSubmit={create} className="space-y-4 rounded-lg border p-5"><h2 className="text-xl font-medium">New content type</h2>
      <div className="grid gap-3 sm:grid-cols-3"><label className="text-sm">Name<input required className={inputClass} value={name} onChange={e => setName(e.target.value)} placeholder="Services" /></label><label className="text-sm">Slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" className={inputClass} value={slug} onChange={e => setSlug(e.target.value)} placeholder="services" /></label><label className="text-sm">Mode<select className={inputClass} value={mode} onChange={e => setMode(e.target.value as typeof mode)}><option value="collection">Collection</option><option value="single">Single entry</option></select></label></div>
      <FieldBuilder fields={fields} onChange={setFields} />
      <Button disabled={saving || !fields.length}>{saving ? "Creating…" : "Create type"}</Button>
    </form>
  </div>;
}
