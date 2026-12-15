"use client";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { useToast } from "@/common/components/ToastProvider";
import { ContentConflictError, createEntry, deleteEntry, deleteType, getEntry, getType, listAssets, listEntries, publishEntry, restoreRevision, saveDraft, unpublishEntry, updateType, uploadAsset, type Asset, type ContentEntry, type ContentType, type Field } from "@/features/content/api";
import { FieldBuilder } from "@/features/content/FieldBuilder";
import { ImageField } from "@/features/content/ImageField";
import { CodeGenerator } from "@/features/content/CodeGenerator";
import { slugFromText, templateForSlug } from "@/features/content/schoolTemplates";

const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export default function TypePage() {
  const showToast = useToast();
  const { typeId } = useParams<{ typeId: string }>();
  const router = useRouter(); const searchParams = useSearchParams(); const entryParam = searchParams.get("entry");
  const [type, setType] = useState<ContentType | null>(null); const [entries, setEntries] = useState<ContentEntry[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]); const [selected, setSelected] = useState<string | null>(null);
  const [typeName, setTypeName] = useState(""); const [fields, setFields] = useState<Field[]>([]);
  const [slug, setSlug] = useState(""); const [data, setData] = useState<Record<string, unknown>>({});
  const [slugEdited, setSlugEdited] = useState(false);
  const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false); const [uploadingImage, setUploadingImage] = useState(false);
  const [conflict, setConflict] = useState(false); const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [structuredText, setStructuredText] = useState<Record<string, string>>({});
  const [structuredErrors, setStructuredErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [referenceEntries, setReferenceEntries] = useState<Record<string, ContentEntry[]>>({});
  const current = entries.find(entry => entry.id === selected);
  const template = type ? templateForSlug(type.slug) : undefined;
  const dirty = (current ? JSON.stringify(data) !== JSON.stringify(current.draftData) : Object.keys(data).length > 0 || slug.length > 0) || Object.keys(structuredErrors).length > 0;
  const typeDirty = type ? typeName !== type.name || JSON.stringify(fields) !== JSON.stringify(type.fields) : false;
  const refresh = useCallback(async () => {
    const [nextType, nextEntries, nextAssets] = await Promise.all([getType(typeId), listEntries(typeId), listAssets()]);
    setType(nextType); setEntries(nextEntries); setAssets(nextAssets);
    if (nextType) { setTypeName(nextType.name); setFields(nextType.fields); }
  }, [typeId]);
  useEffect(() => { refresh().catch(e => setError(e.message)).finally(() => setLoading(false)); }, [refresh]);
  useEffect(() => {
    if (!entryParam) { setSelected(null); return; }
    if (entryParam === "new") { setSelected(null); setSlug(""); setData({}); setStructuredText({}); setStructuredErrors({}); return; }
    const entry = entries.find(item => item.id === entryParam);
    if (!entry) return;
    setSelected(entry.id); setSlug(entry.slug); setData({ ...entry.draftData }); setSlugEdited(false); setStructuredText({}); setStructuredErrors({});
    setError(""); setNotice(""); setConflict(false); setFieldErrors({});
  }, [entryParam, entries]);
  useEffect(() => { const ids = [...new Set(fields.flatMap(field => field.type === "reference" ? [field.config?.targetTypeId] : field.type === "array" && field.config?.itemType === "reference" ? [field.config?.targetTypeId] : []).filter((id): id is string => Boolean(id)))]; if (!ids.length) return; void Promise.all(ids.map(async id => [id, await listEntries(id)] as const)).then(items => setReferenceEntries(Object.fromEntries(items))).catch(() => {}); }, [fields]);
  useEffect(() => {
    if (!dirty && !typeDirty) return;
    const beforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    const followLink = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest("a[href]");
      if (link && link.getAttribute("href")?.startsWith("/") && !window.confirm("Leave this page and discard unsaved changes?")) event.preventDefault();
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", followLink, true);
    return () => { window.removeEventListener("beforeunload", beforeUnload); document.removeEventListener("click", followLink, true); };
  }, [dirty, typeDirty]);
  function choose(entry: ContentEntry | null, force = false) {
    if (!force && dirty && !window.confirm("Discard unsaved entry changes?")) return;
    setSelected(entry?.id ?? null); setSlug(entry?.slug ?? ""); setData(entry ? { ...entry.draftData } : {});
    setSlugEdited(false); setStructuredText({}); setStructuredErrors({});
    setError(""); setNotice(""); setConflict(false); setFieldErrors({});
  }
  function setValue(key: string, value: unknown) {
    setData(current => ({ ...current, [key]: value })); setFieldErrors(old => ({ ...old, [key]: "" }));
    if (!selected && !slugEdited && type?.mode === "collection" && (key === "name" || key === "title") && typeof value === "string") setSlug(slugFromText(value));
  }
  function setStructuredValue(field: Field, text: string) {
    setStructuredText(old => ({ ...old, [field.key]: text }));
    if (!text.trim()) {
      setData(old => { const next = { ...old }; delete next[field.key]; return next; });
      setStructuredErrors(old => { const next = { ...old }; delete next[field.key]; return next; });
      setFieldErrors(old => ({ ...old, [field.key]: "" }));
      return;
    }
    try {
      const parsed: unknown = JSON.parse(text);
      const valid = field.type === "array" ? Array.isArray(parsed) : field.type === "seo" ? typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) : typeof parsed === "object" && parsed !== null;
      if (!valid) throw new Error(field.type === "array" ? "Enter a JSON array, such as []." : field.type === "seo" ? "Enter a JSON object, such as {}." : "Enter a JSON object or array.");
      setData(old => ({ ...old, [field.key]: parsed }));
      setStructuredErrors(old => { const next = { ...old }; delete next[field.key]; return next; });
      setFieldErrors(old => ({ ...old, [field.key]: "" }));
    } catch (error) {
      setStructuredErrors(old => ({ ...old, [field.key]: error instanceof SyntaxError ? "Complete the JSON before saving." : error instanceof Error ? error.message : "Invalid JSON." }));
    }
  }
  async function act(work: () => Promise<void>, message: string) {
    setBusy(true); setError(""); setNotice(""); setConflict(false);
    try { await work(); setNotice(message); showToast(message); } catch (e) {
      if (e instanceof ContentConflictError) setConflict(true);
      const message = e instanceof Error ? e.message : "Request failed";
      setError(message); showToast(message, "error");
    }
    finally { setBusy(false); }
  }
  async function save() {
    if (!validateForm(false)) throw new Error("Check the highlighted fields.");
    if (current) { const updated = await saveDraft(current.id, data, current.version); setEntries(old => old.map(entry => entry.id === updated.id ? updated : entry)); choose(updated, true); }
    else { const created = await createEntry(typeId, slug, data); setEntries(old => [created, ...old]); choose(created, true); router.replace(`/content/${typeId}?entry=${created.id}`); }
  }
  async function publish() {
    if (!validateForm(true)) throw new Error("Check the highlighted fields.");
    let id = current?.id;
    let version = current?.version ?? 0;
    if (id) {
      if (dirty) { const saved = await saveDraft(id, data, version); version = saved.version; setEntries(old => old.map(entry => entry.id === saved.id ? saved : entry)); }
    } else { const created = await createEntry(typeId, slug, data); id = created.id; router.replace(`/content/${typeId}?entry=${created.id}`); }
    const published = await publishEntry(id, version);
    setEntries(old => [published, ...old.filter(entry => entry.id !== published.id)]); choose(published, true);
  }
  function validateForm(complete: boolean) {
    const issues: Record<string, string> = { ...structuredErrors };
    if (type?.mode === "collection" && !current && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) issues.slug = "Use lowercase letters, numbers, and hyphens.";
    if (complete) for (const field of type?.fields ?? []) {
      const value = data[field.key];
      if (field.required && (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0))) issues[field.key] = `${field.label} is required.`;
    }
    setFieldErrors(issues);
    if (Object.keys(issues).length) { setError("Check the highlighted fields."); return false; }
    return true;
  }
  async function addImage(file: File) {
    const asset = await uploadAsset(file);
    setAssets(old => [asset, ...old]);
    return asset;
  }
  if (loading) return <p>Loading…</p>;
  if (!type) return <p>Content type not found. <Link href="/content" className="underline">Back to types</Link></p>;
  const visibleEntries = entries.filter(entry => statusFilter === "all" || (statusFilter === "published" ? Boolean(entry.publishedAt) : !entry.publishedAt));
  const showEditor = entryParam !== null;
  return <div className="space-y-8">
    <header><Link href="/content" className="text-sm text-muted-foreground hover:underline">← All sections</Link><h1 className="mt-2 text-3xl font-semibold">{type.name}</h1><p className="mt-1 text-sm text-muted-foreground">{template?.description ?? (type.mode === "single" ? "Manage this page's draft and published version." : "Add and publish entries for this collection.")}</p></header>
    {error && <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}{conflict && current && <Button type="button" variant="outline" className="ml-3" onClick={() => void act(async () => { const fresh = await getEntry(current.id); if (!fresh) throw new Error("Entry no longer exists"); setEntries(old => old.map(entry => entry.id === fresh.id ? fresh : entry)); choose(fresh, true); }, "Latest version loaded")}>Reload latest</Button>}</div>}{notice && <p role="status" className="rounded-md bg-muted p-3 text-sm">{notice}</p>}
    <section className="space-y-4 rounded-xl border bg-card p-5">{!showEditor ? <><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-semibold">{type.mode === "single" ? "Page" : "Entries"}</h2><p className="text-sm text-muted-foreground">Select an entry to view and edit its details.</p></div><Link href={`/content/${typeId}?entry=new`}><Button type="button">+ Add {template?.entryLabel ?? "entry"}</Button></Link></div>
      <div className="flex gap-2" role="group" aria-label="Filter entries">{(["all", "published", "draft"] as const).map(filter => <Button key={filter} type="button" variant={statusFilter === filter ? "default" : "outline"} onClick={() => setStatusFilter(filter)}>{filter === "all" ? "All" : filter === "published" ? "Published" : "Draft"}</Button>)}</div>
      {visibleEntries.length ? <div className="overflow-x-auto rounded-lg border"><table className="w-full text-left text-sm"><thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Entry</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Last updated</th></tr></thead><tbody>{visibleEntries.map(entry => { const label = String(entry.draftData.name || entry.draftData.title || entry.slug || "Untitled entry"); return <tr key={entry.id} className="border-b last:border-0 hover:bg-muted/50"><td className="px-4 py-3 font-medium"><Link className="block hover:underline" href={`/content/${typeId}?entry=${entry.id}`}>{label}</Link></td><td className="px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-medium ${entry.publishedAt ? "bg-blue-50 text-blue-800" : "bg-amber-50 text-amber-800"}`}>{entry.publishedAt ? "Published" : "Draft"}</span></td><td className="px-4 py-3 text-muted-foreground">{new Date(entry.updatedAt).toLocaleDateString()}</td></tr>; })}</tbody></table></div> : <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">No {statusFilter === "all" ? "entries" : statusFilter} entries yet.</p>}</> :
      <div className="space-y-4"><Link href={`/content/${typeId}`} className="text-sm text-muted-foreground hover:underline">← Back to entries</Link><div className="space-y-4 border-t pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-semibold">{current ? `Edit ${template?.entryLabel ?? "entry"}` : `New ${template?.entryLabel ?? "entry"}`}</h3>{dirty && <span className="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-800">Unsaved changes</span>}</div>
        {current && <p className={`rounded-md px-3 py-2 text-sm ${current.publishedAt ? "bg-blue-50 text-blue-800" : "bg-amber-50 text-amber-800"}`}>{current.publishedAt ? "This entry is live. Save draft changes without affecting the website, or publish to update it." : "This entry is a draft and is not visible on the website."}</p>}
        {type.mode === "collection" && !current && <label className="block text-sm">URL name <span className="text-muted-foreground">(fills from the name or title)</span><input className={inputClass} value={slug} onChange={e => { setSlugEdited(true); setSlug(e.target.value); }} placeholder="e.g. sarita-sharma" />{fieldErrors.slug && <span className="text-destructive">{fieldErrors.slug}</span>}</label>}
        {type.fields.map(field => <div key={field.key} className="space-y-1"><label className="block text-sm font-medium">{field.label}{field.required ? " *" : ""}</label>
          {field.type === "longText" ? <textarea className={inputClass} rows={5} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, e.target.value)} /> :
          field.type === "boolean" ? <input type="checkbox" checked={data[field.key] === true} onChange={e => setValue(field.key, e.target.checked)} /> :
          field.type === "enum" ? <select className={inputClass} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, e.target.value)}><option value="">Choose an option</option>{field.config?.options?.map(option => <option key={option} value={option}>{option}</option>)}</select> :
          field.type === "reference" ? <select className={inputClass} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, e.target.value)}><option value="">Choose an entry</option>{(referenceEntries[field.config?.targetTypeId ?? ""] ?? []).map(entry => <option key={entry.id} value={entry.id}>{String(entry.draftData.title || entry.draftData.name || entry.slug)}</option>)}</select> :
          field.type === "json" || field.type === "array" || field.type === "seo" ? <textarea className={inputClass} rows={5} aria-invalid={Boolean(structuredErrors[field.key] || fieldErrors[field.key])} value={structuredText[field.key] ?? (data[field.key] === undefined ? "" : JSON.stringify(data[field.key], null, 2))} onChange={e => setStructuredValue(field, e.target.value)} placeholder={field.type === "seo" ? '{ "title": "", "description": "", "noIndex": false }' : field.type === "array" ? "[]" : "{}"} /> :
          field.type === "image" || field.type === "images" || field.type === "media" ? <ImageField label={field.label} value={field.type === "images" ? (Array.isArray(data[field.key]) ? data[field.key] as string[] : []) : typeof data[field.key] === "string" ? data[field.key] as string : null} multiple={field.type === "images"} assets={assets} onChange={value => setValue(field.key, value)} onUpload={addImage} onUploadingChange={setUploadingImage} disabled={busy || uploadingImage} /> :
          <input className={inputClass} type={field.type === "number" ? "number" : field.type === "date" ? "date" : field.type === "color" ? "color" : "text"} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, field.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value)} />}
          {(fieldErrors[field.key] || structuredErrors[field.key]) && <p className="text-xs text-destructive">{fieldErrors[field.key] || structuredErrors[field.key]}</p>}
        </div>)}
        <div className="flex flex-wrap gap-2"><Button disabled={busy || uploadingImage || (type.mode === "collection" && !current && !slug)} onClick={() => void act(save, "Draft saved. The website has not changed.")}>Save draft</Button><Button disabled={busy || uploadingImage || (type.mode === "collection" && !current && !slug)} onClick={() => void act(publish, "Published. Refresh the website to see it.")}>Save & publish</Button>
          {current?.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Unpublish this entry from websites and apps?")) void act(async () => { const updated = await unpublishEntry(current.id, current.version); setEntries(old => old.map(item => item.id === updated.id ? updated : item)); choose(updated, true); }, "Unpublished"); }}>Unpublish</Button>}
          {current && !current.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Delete this draft and its history permanently?")) void act(async () => { await deleteEntry(current.id, current.version); setEntries(old => old.filter(item => item.id !== current.id)); choose(null, true); }, "Entry deleted"); }}>Delete entry</Button>}
        </div>
        {current && current.revisions.length > 0 && <section className="space-y-2 border-t pt-4"><h4 className="font-medium">Published history</h4><p className="text-sm text-muted-foreground">Restoring copies a version into the draft. The live version stays as it is until you publish.</p><div className="space-y-2">{[...current.revisions].reverse().map(revision => <div key={revision.number} className="flex items-center justify-between rounded border p-2 text-sm"><span>Version {revision.number} · {new Date(revision.publishedAt).toLocaleString()}{revision.publishedByName ? ` · ${revision.publishedByName}` : ""}</span><Button variant="outline" disabled={busy} onClick={() => { if (window.confirm(`Restore published version ${revision.number} into the draft?`)) void act(async () => { const updated = await restoreRevision(current.id, revision.number, current.version); setEntries(old => old.map(item => item.id === updated.id ? updated : item)); choose(updated, true); }, "Revision restored to draft"); }}>Restore draft</Button></div>)}</div></section>}
      </div></div>}
    </section>
    <details className="rounded-xl border bg-card p-5"><summary className="cursor-pointer text-base font-semibold">Advanced: section fields and settings</summary><div className="mt-4 space-y-4"><p className="text-sm text-muted-foreground">With entries present, existing fields can change labels and new fields must be optional.</p>
      <label className="block text-sm">Display name<input className={inputClass} value={typeName} onChange={e => setTypeName(e.target.value)} /></label><FieldBuilder fields={fields} onChange={setFields} lockedKeys={type.fields.map(field => field.key)} />
      <div className="flex gap-2"><Button disabled={busy} onClick={() => void act(async () => { const updated = await updateType(typeId, typeName, fields); setType(updated); setFields(updated.fields); }, "Type updated")}>Save type</Button>
        {!entries.length && type.slug !== "site-profile" && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Delete this empty content type?")) void act(async () => { await deleteType(typeId); window.location.href = "/content"; }, "Type deleted"); }}>Delete type</Button>}
      </div>
    </div></details>
    <CodeGenerator model={type} />
  </div>;
}
