"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { ContentConflictError, createEntry, deleteEntry, deleteType, getEntry, getType, listAssets, listEntries, publishEntry, restoreRevision, saveDraft, unpublishEntry, updateType, uploadAsset, type Asset, type ContentEntry, type ContentType, type Field } from "@/features/content/api";
import { FieldBuilder } from "@/features/content/FieldBuilder";
import { AssetThumbnail } from "@/features/content/AssetThumbnail";
import { slugFromText, templateForSlug } from "@/features/content/schoolTemplates";

const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export default function TypePage() {
  const { typeId } = useParams<{ typeId: string }>();
  const [type, setType] = useState<ContentType | null>(null); const [entries, setEntries] = useState<ContentEntry[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]); const [selected, setSelected] = useState<string | null>(null);
  const [typeName, setTypeName] = useState(""); const [fields, setFields] = useState<Field[]>([]);
  const [slug, setSlug] = useState(""); const [data, setData] = useState<Record<string, unknown>>({});
  const [slugEdited, setSlugEdited] = useState(false); const [creating, setCreating] = useState(false);
  const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false);
  const [conflict, setConflict] = useState(false); const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const current = entries.find(entry => entry.id === selected);
  const template = type ? templateForSlug(type.slug) : undefined;
  const dirty = current ? JSON.stringify(data) !== JSON.stringify(current.draftData) : Object.keys(data).length > 0 || slug.length > 0;
  const typeDirty = type ? typeName !== type.name || JSON.stringify(fields) !== JSON.stringify(type.fields) : false;
  const refresh = useCallback(async () => {
    const [nextType, nextEntries, nextAssets] = await Promise.all([getType(typeId), listEntries(typeId), listAssets()]);
    setType(nextType); setEntries(nextEntries); setAssets(nextAssets);
    if (nextType) { setTypeName(nextType.name); setFields(nextType.fields); }
  }, [typeId]);
  useEffect(() => { refresh().catch(e => setError(e.message)).finally(() => setLoading(false)); }, [refresh]);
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
    setCreating(!entry); setSlugEdited(false);
    setError(""); setNotice(""); setConflict(false); setFieldErrors({});
  }
  function setValue(key: string, value: unknown) {
    setData(current => ({ ...current, [key]: value })); setFieldErrors(old => ({ ...old, [key]: "" }));
    if (!selected && !slugEdited && type?.mode === "collection" && (key === "name" || key === "title") && typeof value === "string") setSlug(slugFromText(value));
  }
  async function act(work: () => Promise<void>, message: string) {
    setBusy(true); setError(""); setNotice(""); setConflict(false);
    try { await work(); setNotice(message); } catch (e) {
      if (e instanceof ContentConflictError) setConflict(true);
      setError(e instanceof Error ? e.message : "Request failed");
    }
    finally { setBusy(false); }
  }
  async function save() {
    if (!validateForm(false)) throw new Error("Check the highlighted fields.");
    if (current) { const updated = await saveDraft(current.id, data, current.version); setEntries(old => old.map(entry => entry.id === updated.id ? updated : entry)); choose(updated, true); }
    else { const created = await createEntry(typeId, slug, data); setEntries(old => [created, ...old]); choose(created, true); }
  }
  async function publish() {
    if (!validateForm(true)) throw new Error("Check the highlighted fields.");
    let id = current?.id;
    let version = current?.version ?? 0;
    if (id) {
      if (dirty) { const saved = await saveDraft(id, data, version); version = saved.version; setEntries(old => old.map(entry => entry.id === saved.id ? saved : entry)); }
    } else { const created = await createEntry(typeId, slug, data); id = created.id; }
    const published = await publishEntry(id, version);
    setEntries(old => [published, ...old.filter(entry => entry.id !== published.id)]); choose(published, true);
  }
  function validateForm(complete: boolean) {
    const issues: Record<string, string> = {};
    if (type?.mode === "collection" && !current && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) issues.slug = "Use lowercase letters, numbers, and hyphens.";
    if (complete) for (const field of type?.fields ?? []) {
      const value = data[field.key];
      if (field.required && (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0))) issues[field.key] = `${field.label} is required.`;
    }
    setFieldErrors(issues);
    if (Object.keys(issues).length) { setError("Check the highlighted fields."); return false; }
    return true;
  }
  async function addImage(file: File, field: Field) {
    await act(async () => {
      const asset = await uploadAsset(file); setAssets(old => [asset, ...old]);
      setData(old => ({ ...old, [field.key]: field.type === "images" ? [...(Array.isArray(old[field.key]) ? old[field.key] as string[] : []), asset.id] : asset.id }));
    }, "Image uploaded. Save the draft to keep this selection.");
  }
  if (loading) return <p>Loading…</p>;
  if (!type) return <p>Content type not found. <Link href="/content" className="underline">Back to types</Link></p>;
  return <div className="space-y-8">
    <header><Link href="/content" className="text-sm text-muted-foreground hover:underline">← All sections</Link><h1 className="mt-2 text-3xl font-semibold">{type.name}</h1><p className="mt-1 text-sm text-muted-foreground">{template?.description ?? (type.mode === "single" ? "Manage this page's draft and published version." : "Add and publish entries for this collection.")}</p></header>
    {error && <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}{conflict && current && <Button type="button" variant="outline" className="ml-3" onClick={() => void act(async () => { const fresh = await getEntry(current.id); if (!fresh) throw new Error("Entry no longer exists"); setEntries(old => old.map(entry => entry.id === fresh.id ? fresh : entry)); choose(fresh, true); }, "Latest version loaded")}>Reload latest</Button>}</div>}{notice && <p role="status" className="rounded-md bg-muted p-3 text-sm">{notice}</p>}
    <section className="space-y-4 rounded-xl border bg-card p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-semibold">{type.mode === "single" ? "Page" : "Entries"}</h2><p className="text-sm text-muted-foreground">Save a draft first, or publish it when ready for the website.</p></div>{(type.mode === "collection" || !entries.length) && <Button type="button" variant="outline" onClick={() => choose(null)}>+ Add {template?.entryLabel ?? "entry"}</Button>}</div>
      {entries.length ? <div className="grid gap-2 sm:grid-cols-2">{entries.map(entry => { const label = String(entry.draftData.name || entry.draftData.title || entry.slug); const changed = entry.publishedAt && JSON.stringify(entry.draftData) !== JSON.stringify(entry.publishedData); return <button key={entry.id} type="button" onClick={() => choose(entry)} className={`rounded-lg border p-3 text-left hover:bg-muted ${entry.id === selected ? "border-emerald-700 bg-emerald-50" : ""}`}><strong className="block truncate text-sm">{label}</strong><span className={`mt-1 inline-block text-xs ${entry.publishedAt ? "text-emerald-700" : "text-amber-700"}`}>{entry.publishedAt ? "● Published" : "● Draft only"}{changed ? " · Unpublished edits" : ""}</span></button>; })}</div> : <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">Nothing here yet. Add {template?.entryLabel ?? "an entry"} to get started.</p>}
      {(selected || creating || !entries.length) && <div className="space-y-4 border-t pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-semibold">{current ? `Edit ${template?.entryLabel ?? "entry"}` : `New ${template?.entryLabel ?? "entry"}`}</h3>{dirty && <span className="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-800">Unsaved changes</span>}</div>
        {current && <p className={`rounded-md px-3 py-2 text-sm ${current.publishedAt ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>{current.publishedAt ? "This entry is live. Save draft changes without affecting the website, or publish to update it." : "This entry is a draft and is not visible on the website."}</p>}
        {type.mode === "collection" && !current && <label className="block text-sm">URL name <span className="text-muted-foreground">(fills from the name or title)</span><input className={inputClass} value={slug} onChange={e => { setSlugEdited(true); setSlug(e.target.value); }} placeholder="e.g. sarita-sharma" />{fieldErrors.slug && <span className="text-destructive">{fieldErrors.slug}</span>}</label>}
        {type.fields.map(field => <div key={field.key} className="space-y-1"><label className="block text-sm font-medium">{field.label}{field.required ? " *" : ""}</label>
          {field.type === "longText" ? <textarea className={inputClass} rows={5} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, e.target.value)} /> :
          field.type === "boolean" ? <input type="checkbox" checked={data[field.key] === true} onChange={e => setValue(field.key, e.target.checked)} /> :
          field.type === "image" || field.type === "images" ? <div className="space-y-2"><select className={inputClass} value={field.type === "image" ? String(data[field.key] ?? "") : ""} onChange={e => { if (!e.target.value) return; setValue(field.key, field.type === "images" ? [...new Set([...(Array.isArray(data[field.key]) ? data[field.key] as string[] : []), e.target.value])] : e.target.value); }}><option value="">{field.type === "image" ? "Choose image" : "Add existing image"}</option>{assets.map(asset => <option key={asset.id} value={asset.id}>{asset.originalName}</option>)}</select>
            {field.type === "image" && typeof data[field.key] === "string" && <div className="flex items-center gap-3"><AssetThumbnail id={data[field.key] as string} alt={assets.find(asset => asset.id === data[field.key])?.originalName ?? field.label} /><button type="button" className="text-sm underline" onClick={() => setValue(field.key, null)}>Clear image</button></div>}
            {field.type === "images" && Array.isArray(data[field.key]) && <div className="flex flex-wrap gap-2">{(data[field.key] as string[]).map(id => <button key={id} type="button" className="flex flex-col items-center gap-1 rounded border p-2 text-xs" onClick={() => setValue(field.key, (data[field.key] as string[]).filter(item => item !== id))}><AssetThumbnail id={id} alt={assets.find(asset => asset.id === id)?.originalName ?? field.label} /><span>{assets.find(asset => asset.id === id)?.originalName ?? id} ×</span></button>)}</div>}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" aria-label={`Upload ${field.label}`} onChange={e => { const file = e.target.files?.[0]; if (file) void addImage(file, field); e.currentTarget.value = ""; }} /></div> :
          <input className={inputClass} type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, field.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value)} />}
          {fieldErrors[field.key] && <p className="text-xs text-destructive">{fieldErrors[field.key]}</p>}
        </div>)}
        <div className="flex flex-wrap gap-2"><Button disabled={busy || (type.mode === "collection" && !current && !slug)} onClick={() => void act(save, "Draft saved. The website has not changed.")}>Save draft</Button><Button disabled={busy || (type.mode === "collection" && !current && !slug)} onClick={() => void act(publish, "Published. Refresh the website to see it.")}>Save & publish</Button>
          {current?.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Unpublish this entry from websites and apps?")) void act(async () => { const updated = await unpublishEntry(current.id, current.version); setEntries(old => old.map(item => item.id === updated.id ? updated : item)); choose(updated, true); }, "Unpublished"); }}>Unpublish</Button>}
          {current && !current.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Delete this draft and its history permanently?")) void act(async () => { await deleteEntry(current.id, current.version); setEntries(old => old.filter(item => item.id !== current.id)); choose(null, true); }, "Entry deleted"); }}>Delete entry</Button>}
        </div>
        {current && current.revisions.length > 0 && <section className="space-y-2 border-t pt-4"><h4 className="font-medium">Published history</h4><p className="text-sm text-muted-foreground">Restoring copies a version into the draft. The live version stays as it is until you publish.</p><div className="space-y-2">{[...current.revisions].reverse().map(revision => <div key={revision.number} className="flex items-center justify-between rounded border p-2 text-sm"><span>Version {revision.number} · {new Date(revision.publishedAt).toLocaleString()}{revision.publishedByName ? ` · ${revision.publishedByName}` : ""}</span><Button variant="outline" disabled={busy} onClick={() => { if (window.confirm(`Restore published version ${revision.number} into the draft?`)) void act(async () => { const updated = await restoreRevision(current.id, revision.number, current.version); setEntries(old => old.map(item => item.id === updated.id ? updated : item)); choose(updated, true); }, "Revision restored to draft"); }}>Restore draft</Button></div>)}</div></section>}
      </div>}
    </section>
    <details className="rounded-xl border bg-card p-5"><summary className="cursor-pointer text-base font-semibold">Advanced: section fields and settings</summary><div className="mt-4 space-y-4"><p className="text-sm text-muted-foreground">With entries present, existing fields can change labels and new fields must be optional.</p>
      <label className="block text-sm">Display name<input className={inputClass} value={typeName} onChange={e => setTypeName(e.target.value)} /></label><FieldBuilder fields={fields} onChange={setFields} />
      <div className="flex gap-2"><Button disabled={busy} onClick={() => void act(async () => { const updated = await updateType(typeId, typeName, fields); setType(updated); setFields(updated.fields); }, "Type updated")}>Save type</Button>
        {!entries.length && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Delete this empty content type?")) void act(async () => { await deleteType(typeId); window.location.href = "/content"; }, "Type deleted"); }}>Delete type</Button>}
      </div>
    </div></details>
  </div>;
}
