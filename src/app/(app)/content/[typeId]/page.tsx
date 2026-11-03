"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { createEntry, deleteEntry, deleteType, getType, listAssets, listEntries, publishEntry, saveDraft, unpublishEntry, updateType, uploadAsset, type Asset, type ContentEntry, type ContentType, type Field } from "@/features/content/api";
import { FieldBuilder } from "@/features/content/FieldBuilder";
import { AssetThumbnail } from "@/features/content/AssetThumbnail";

const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export default function TypePage() {
  const { typeId } = useParams<{ typeId: string }>();
  const [type, setType] = useState<ContentType | null>(null); const [entries, setEntries] = useState<ContentEntry[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]); const [selected, setSelected] = useState<string | null>(null);
  const [typeName, setTypeName] = useState(""); const [fields, setFields] = useState<Field[]>([]);
  const [slug, setSlug] = useState(""); const [data, setData] = useState<Record<string, unknown>>({});
  const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const current = entries.find(entry => entry.id === selected);
  const refresh = useCallback(async () => {
    const [nextType, nextEntries, nextAssets] = await Promise.all([getType(typeId), listEntries(typeId), listAssets()]);
    setType(nextType); setEntries(nextEntries); setAssets(nextAssets);
    if (nextType) { setTypeName(nextType.name); setFields(nextType.fields); }
  }, [typeId]);
  useEffect(() => { refresh().catch(e => setError(e.message)).finally(() => setLoading(false)); }, [refresh]);
  function choose(entry: ContentEntry | null) {
    setSelected(entry?.id ?? null); setSlug(entry?.slug ?? ""); setData(entry ? { ...entry.draftData } : {}); setError(""); setNotice("");
  }
  function setValue(key: string, value: unknown) { setData(current => ({ ...current, [key]: value })); }
  async function act(work: () => Promise<void>, message: string) {
    setBusy(true); setError(""); setNotice("");
    try { await work(); setNotice(message); } catch (e) { setError(e instanceof Error ? e.message : "Request failed"); }
    finally { setBusy(false); }
  }
  async function save() {
    if (current) { const updated = await saveDraft(current.id, data); setEntries(old => old.map(entry => entry.id === updated.id ? updated : entry)); choose(updated); }
    else { const created = await createEntry(typeId, slug, data); setEntries(old => [created, ...old]); choose(created); }
  }
  async function publish() {
    let id = current?.id;
    if (id) await saveDraft(id, data);
    else { const created = await createEntry(typeId, slug, data); id = created.id; }
    const published = await publishEntry(id);
    setEntries(old => [published, ...old.filter(entry => entry.id !== published.id)]); choose(published);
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
    <header><Link href="/content" className="text-sm underline">← Content types</Link><h1 className="mt-2 text-3xl font-semibold">{type.name}</h1><p className="text-sm text-muted-foreground">{type.slug} · {type.mode}</p></header>
    {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}{notice && <p role="status" className="rounded-md bg-muted p-3 text-sm">{notice}</p>}
    <section className="space-y-4 rounded-lg border p-5"><h2 className="text-xl font-medium">Entries</h2>
      {entries.length ? <div className="flex flex-wrap gap-2">{entries.map(entry => <Button key={entry.id} type="button" variant={entry.id === selected ? "default" : "outline"} onClick={() => choose(entry)}>{entry.slug} · {entry.publishedAt ? "Published" : "Draft"}</Button>)}</div> : <p className="text-sm text-muted-foreground">No entries yet.</p>}
      {(type.mode === "collection" || !entries.length) && <Button type="button" variant="outline" onClick={() => choose(null)}>New entry</Button>}
      {(selected || !entries.length || (type.mode === "collection" && slug === "")) && <div className="space-y-4 border-t pt-4">
        <h3 className="font-medium">{current ? `Edit ${current.slug}` : "New entry"}</h3>
        {type.mode === "collection" && !current && <label className="block text-sm">Entry slug<input className={inputClass} value={slug} onChange={e => setSlug(e.target.value)} placeholder="our-first-service" /></label>}
        {type.fields.map(field => <div key={field.key} className="space-y-1"><label className="block text-sm font-medium">{field.label}{field.required ? " *" : ""}</label>
          {field.type === "longText" ? <textarea className={inputClass} rows={5} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, e.target.value)} /> :
          field.type === "boolean" ? <input type="checkbox" checked={data[field.key] === true} onChange={e => setValue(field.key, e.target.checked)} /> :
          field.type === "image" || field.type === "images" ? <div className="space-y-2"><select className={inputClass} value={field.type === "image" ? String(data[field.key] ?? "") : ""} onChange={e => { if (!e.target.value) return; setValue(field.key, field.type === "images" ? [...new Set([...(Array.isArray(data[field.key]) ? data[field.key] as string[] : []), e.target.value])] : e.target.value); }}><option value="">{field.type === "image" ? "Choose image" : "Add existing image"}</option>{assets.map(asset => <option key={asset.id} value={asset.id}>{asset.originalName}</option>)}</select>
            {field.type === "image" && typeof data[field.key] === "string" && <div className="flex items-center gap-3"><AssetThumbnail id={data[field.key] as string} alt={assets.find(asset => asset.id === data[field.key])?.originalName ?? field.label} /><button type="button" className="text-sm underline" onClick={() => setValue(field.key, null)}>Clear image</button></div>}
            {field.type === "images" && Array.isArray(data[field.key]) && <div className="flex flex-wrap gap-2">{(data[field.key] as string[]).map(id => <button key={id} type="button" className="flex flex-col items-center gap-1 rounded border p-2 text-xs" onClick={() => setValue(field.key, (data[field.key] as string[]).filter(item => item !== id))}><AssetThumbnail id={id} alt={assets.find(asset => asset.id === id)?.originalName ?? field.label} /><span>{assets.find(asset => asset.id === id)?.originalName ?? id} ×</span></button>)}</div>}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" aria-label={`Upload ${field.label}`} onChange={e => { const file = e.target.files?.[0]; if (file) void addImage(file, field); e.currentTarget.value = ""; }} /></div> :
          <input className={inputClass} type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"} value={String(data[field.key] ?? "")} onChange={e => setValue(field.key, field.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value)} />}
        </div>)}
        <div className="flex flex-wrap gap-2"><Button disabled={busy || (type.mode === "collection" && !current && !slug)} onClick={() => void act(save, "Draft saved")}>Save draft</Button><Button disabled={busy || (type.mode === "collection" && !current && !slug)} onClick={() => void act(publish, "Published")}>Publish</Button>
          {current?.publishedAt && <Button variant="outline" disabled={busy} onClick={() => void act(async () => { const updated = await unpublishEntry(current.id); setEntries(old => old.map(item => item.id === updated.id ? updated : item)); choose(updated); }, "Unpublished")}>Unpublish</Button>}
          {current && !current.publishedAt && <Button variant="outline" disabled={busy} onClick={() => void act(async () => { await deleteEntry(current.id); setEntries(old => old.filter(item => item.id !== current.id)); choose(null); }, "Entry deleted")}>Delete entry</Button>}
        </div>
      </div>}
    </section>
    <section className="space-y-4 rounded-lg border p-5"><h2 className="text-xl font-medium">Content type settings</h2><p className="text-sm text-muted-foreground">With entries present, existing fields can change labels and new fields must be optional.</p>
      <label className="block text-sm">Display name<input className={inputClass} value={typeName} onChange={e => setTypeName(e.target.value)} /></label><FieldBuilder fields={fields} onChange={setFields} />
      <div className="flex gap-2"><Button disabled={busy} onClick={() => void act(async () => { const updated = await updateType(typeId, typeName, fields); setType(updated); setFields(updated.fields); }, "Type updated")}>Save type</Button>
        {!entries.length && <Button variant="outline" disabled={busy} onClick={() => void act(async () => { await deleteType(typeId); window.location.href = "/content"; }, "Type deleted")}>Delete type</Button>}
      </div>
    </section>
  </div>;
}
