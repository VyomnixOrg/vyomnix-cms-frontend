"use client";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { useToast } from "@/common/components/ToastProvider";
import { ImageField } from "@/features/content/ImageField";
import { listAssets, uploadAsset, type Asset, ContentConflictError } from "@/features/content/api";
import { createNotice, deleteNotice, listNotices, publishNotice, restoreNotice, saveNoticeDraft, unpublishNotice, type Notice, type NoticeData } from "@/features/workflow/api";

const empty: NoticeData = { title: "", body: "", imageAssetId: null };
const input = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export default function NoticesPage() {
  const showToast = useToast();
  const [items, setItems] = useState<Notice[]>([]); const [assets, setAssets] = useState<Asset[]>([]);
  const [page, setPage] = useState(0); const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState(""); const [search, setSearch] = useState(""); const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null); const [draft, setDraft] = useState<NoticeData>(empty);
  const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false); const [uploadingImage, setUploadingImage] = useState(false); const [conflict, setConflict] = useState(false);
  const current = items.find(item => item.id === selected);
  const dirty = current ? JSON.stringify(draft) !== JSON.stringify(current.draft) : Boolean(draft.title || draft.body || draft.imageAssetId);
  const load = useCallback(async () => { const result = await listNotices(page, status || undefined, query || undefined); setItems(result.items); setHasMore(result.hasMore); }, [page, status, query]);
  useEffect(() => { load().catch(e => setError(e.message)); listAssets().then(setAssets).catch(e => setError(e.message)); }, [load]);
  useEffect(() => { if (!dirty) return; const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; }; window.addEventListener("beforeunload", warn); return () => window.removeEventListener("beforeunload", warn); }, [dirty]);
  function choose(item: Notice | null, force = false) {
    if (!force && dirty && !window.confirm("Discard unsaved notice changes?")) return;
    setSelected(item?.id ?? null); setDraft(item ? { ...item.draft } : { ...empty }); setError(""); setNotice(""); setConflict(false);
  }
  async function run(work: () => Promise<void>, success: string) { setBusy(true); setError(""); setNotice(""); setConflict(false); try { await work(); setNotice(success); showToast(success); } catch (e) { if (e instanceof ContentConflictError || (e instanceof Error && e.message.includes("changed"))) setConflict(true); const message = e instanceof Error ? e.message : "Request failed"; setError(message); showToast(message, "error"); } finally { setBusy(false); } }
  function update(item: Notice) { setItems(old => [item, ...old.filter(value => value.id !== item.id)]); choose(item, true); }
  async function save() { if (current) update(await saveNoticeDraft(current.id, draft, current.version)); else update(await createNotice(draft)); }
  async function publish() {
    let item = current;
    if (item && dirty) item = await saveNoticeDraft(item.id, draft, item.version);
    if (!item) item = await createNotice(draft);
    update(await publishNotice(item.id, item.version));
  }
  async function upload(file: File) { const asset = await uploadAsset(file); setAssets(old => [asset, ...old]); return asset; }
  return <div className="space-y-7"><header><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#3b70c2]">Stay connected</p><h1 className="font-sans text-4xl font-semibold tracking-tight">Notices</h1><p className="mt-3 text-sm text-muted-foreground">Create announcements that appear on your website and in the mobile app.</p></header>
    {error && <div role="alert" className="rounded bg-destructive/10 p-3 text-sm text-destructive">{error}{conflict && <Button className="ml-3" variant="outline" onClick={() => void run(async () => { await load(); choose(null, true); }, "Latest notices loaded")}>Reload</Button>}</div>}
    {notice && <p role="status" className="rounded bg-muted p-3 text-sm">{notice}</p>}
    <div className="flex flex-wrap gap-2"><form className="flex gap-2" onSubmit={e => { e.preventDefault(); setPage(0); setQuery(search); }}><input className={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Search titles" aria-label="Search notices" /><Button>Search</Button></form><select className={input} value={status} onChange={e => { setPage(0); setStatus(e.target.value); }} aria-label="Notice status"><option value="">All</option><option value="draft">Draft only</option><option value="published">Published</option></select></div>
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]"><aside className="space-y-2"><Button variant="outline" className="w-full" onClick={() => choose(null)}>New notice</Button>{items.map(item => <button key={item.id} type="button" onClick={() => choose(item)} className={`w-full rounded-xl border bg-card p-4 text-left text-sm transition hover:border-[#b5cbec] hover:shadow-md ${selected === item.id ? "border-[#8eafe1] bg-[#edf4ff]" : ""}`}><strong className="block truncate">{item.draft.title || "Untitled draft"}</strong><span className="mt-2 block text-xs font-semibold text-muted-foreground">{item.publishedAt ? "● Published" : "○ Draft"}</span></button>)}<div className="flex gap-2"><Button variant="outline" disabled={page === 0} onClick={() => setPage(old => old - 1)}>Previous</Button><Button variant="outline" disabled={!hasMore} onClick={() => setPage(old => old + 1)}>Next</Button></div></aside>
      <section className="space-y-5 rounded-xl border bg-card p-6"><h2 className="font-serif text-2xl font-normal">{current ? "Edit notice" : "New notice"}{dirty && <span className="ml-2 text-sm font-normal text-muted-foreground">Unsaved</span>}</h2>
        <label className="block text-sm">Title<input className={input} value={draft.title} maxLength={160} onChange={e => setDraft(old => ({ ...old, title: e.target.value }))} /></label>
        <label className="block text-sm">Body<textarea className={input} value={draft.body} maxLength={10000} rows={8} onChange={e => setDraft(old => ({ ...old, body: e.target.value }))} /></label>
        <ImageField label="Notice image" value={draft.imageAssetId} assets={assets} onChange={value => setDraft(old => ({ ...old, imageAssetId: typeof value === "string" ? value : null }))} onUpload={upload} onUploadingChange={setUploadingImage} disabled={busy} />
        <div className="flex flex-wrap gap-2"><Button disabled={busy || uploadingImage} onClick={() => void run(save, "Draft saved")}>Save draft</Button><Button disabled={busy || uploadingImage || !draft.title.trim() || !draft.body.trim()} onClick={() => void run(publish, "Notice published")}>Publish</Button>{current?.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Unpublish this notice?")) void run(async () => update(await unpublishNotice(current.id, current.version)), "Unpublished"); }}>Unpublish</Button>}{current && !current.publishedAt && <Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Permanently delete this notice and its history?")) void run(async () => { await deleteNotice(current.id, current.version); setItems(old => old.filter(item => item.id !== current.id)); choose(null, true); }, "Notice deleted"); }}>Delete</Button>}</div>
        {current && current.revisions.length > 0 && <div className="space-y-2 border-t pt-4"><h3 className="font-medium">Published history</h3><p className="text-xs text-muted-foreground">Restoring creates a draft; the website changes only after publishing.</p>{[...current.revisions].reverse().map(revision => <div key={revision.number} className="flex items-center justify-between gap-2 rounded border p-2 text-sm"><span>Version {revision.number} · {new Date(revision.publishedAt).toLocaleString()} · {revision.publishedByName ?? "Staff"}</span><Button variant="outline" disabled={busy} onClick={() => { if (window.confirm("Restore this version to draft?")) void run(async () => update(await restoreNotice(current.id, revision.number, current.version)), "Revision restored to draft"); }}>Restore</Button></div>)}</div>}
      </section></div></div>;
}
