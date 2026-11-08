"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/common/components/ui/button";
import { createType, graph, listEntries, listTypes, type ContentType, type Field } from "@/features/content/api";
import { FieldBuilder } from "@/features/content/FieldBuilder";
import { schoolTemplates, slugFromText, templateForSlug, type SchoolTemplate } from "@/features/content/schoolTemplates";

const inputClass = "mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm";
type Counts = Record<string, { total: number; published: number }>;

export default function ContentPage() {
  const router = useRouter();
  const [types, setTypes] = useState<ContentType[]>([]);
  const [counts, setCounts] = useState<Counts>({});
  const [tenantSlug, setTenantSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [mode, setMode] = useState<"single" | "collection">("collection");
  const [fields, setFields] = useState<Field[]>([{ key: "title", label: "Title", type: "text", required: true }]);

  const load = useCallback(async () => {
    const [items, tenant] = await Promise.all([listTypes(), graph<{ currentTenant: { slug: string } }>("query { currentTenant { slug } }")]);
    setTypes(items);
    setTenantSlug(tenant.currentTenant.slug);
    const results = await Promise.allSettled(items.map(item => listEntries(item.id)));
    setCounts(Object.fromEntries(results.map((result, index) => [items[index].id, result.status === "fulfilled"
      ? { total: result.value.length, published: result.value.filter(entry => entry.publishedAt).length }
      : { total: 0, published: 0 }])));
  }, []);
  useEffect(() => { load().catch(problem => setError(problem instanceof Error ? problem.message : "Could not load content")).finally(() => setLoading(false)); }, [load]);

  async function run(work: () => Promise<void>) {
    setBusy(true); setError(""); setSuccess("");
    try { await work(); } catch (problem) { setError(problem instanceof Error ? problem.message : "Request failed"); }
    finally { setBusy(false); }
  }
  function addTemplate(template: SchoolTemplate) {
    void run(async () => {
      const existing = types.find(type => type.slug === template.slug);
      const item = existing ?? await createType({ name: template.name, slug: template.slug, mode: template.mode, fields: template.fields });
      router.push(`/content/${item.id}`);
    });
  }
  function addMissing() {
    void run(async () => {
      let added = 0;
      for (const template of schoolTemplates) {
        if (types.some(type => type.slug === template.slug)) continue;
        await createType({ name: template.name, slug: template.slug, mode: template.mode, fields: template.fields });
        added++;
      }
      await load();
      setSuccess(added ? `${added} starter sections added. Open a section to add content, then publish it.` : "All starter sections are ready.");
    });
  }
  function createCustom(event: React.FormEvent) {
    event.preventDefault();
    void run(async () => {
      const item = await createType({ name: name.trim(), slug: slug.trim(), mode, fields });
      router.push(`/content/${item.id}`);
    });
  }
  const missingCount = schoolTemplates.filter(template => !types.some(type => type.slug === template.slug)).length;
  const publishedCount = Object.values(counts).reduce((total, count) => total + count.published, 0);

  return <div className="space-y-8">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Website content</p><h1 className="text-3xl font-semibold">Manage your pages</h1><p className="mt-2 text-sm text-muted-foreground">Choose a section, add content, then publish it to your website.</p></div>{tenantSlug === "demo-school" && <Link href="/demo-school" target="_blank" className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted">View live demo ↗</Link>}</header>
    {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    {success && <p role="status" className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-800">{success}</p>}
    <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">Sections</p><strong className="mt-1 block text-2xl">{types.length}</strong></div><div className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">Published items</p><strong className="mt-1 block text-2xl">{publishedCount}</strong></div><div className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">Next step</p><strong className="mt-1 block text-sm">{missingCount ? "Add a starter section" : "Open a section and publish"}</strong></div></div>
    <section className="space-y-4"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">Starter sections</h2><p className="text-sm text-muted-foreground">Ready-made sections you can adapt for a school, restaurant, consultancy, or shop. Add only what your site needs.</p></div><Button type="button" variant="outline" disabled={busy || loading || !missingCount} onClick={addMissing}>{busy ? "Adding…" : missingCount ? `Add ${missingCount} missing sections` : "All sections added"}</Button></div>
      {loading ? <p className="text-sm text-muted-foreground">Loading sections…</p> : <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{schoolTemplates.map(template => { const item = types.find(type => type.slug === template.slug); const count = item ? counts[item.id] : null; return <div key={template.slug} className="flex flex-col rounded-xl border bg-card p-5"><span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-emerald-50 text-xl text-emerald-800" aria-hidden="true">{template.icon}</span><h3 className="font-semibold">{template.name}</h3><p className="mt-1 min-h-12 text-sm leading-5 text-muted-foreground">{template.description}</p><p className="mt-4 text-xs text-muted-foreground">{item ? `${count?.published ?? 0} published · ${count?.total ?? 0} total` : "Ready to add"}</p>{item ? <Link href={`/content/${item.id}`} className="mt-3 rounded-md border px-3 py-2 text-center text-sm font-medium hover:bg-muted">Manage section →</Link> : <Button type="button" className="mt-3" disabled={busy} onClick={() => addTemplate(template)}>Add section</Button>}</div>; })}</div>}
    </section>
    <section className="space-y-4"><div><h2 className="text-xl font-semibold">All sections</h2><p className="text-sm text-muted-foreground">Open a section to edit its drafts and published entries.</p></div>{!loading && types.length === 0 ? <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">No sections yet. Add the school starter sections above to begin.</p> : <div className="grid gap-3 sm:grid-cols-2">{types.map(type => <Link key={type.id} href={`/content/${type.id}`} className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 hover:bg-muted"><div><strong className="block">{type.name}</strong><span className="text-xs text-muted-foreground">{templateForSlug(type.slug)?.description ?? `${type.mode === "single" ? "One page" : "Collection"} · ${type.slug}`}</span></div><span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800">{counts[type.id]?.published ?? 0} live</span></Link>)}</div>}</section>
    <details className="rounded-xl border bg-card p-5"><summary className="cursor-pointer text-base font-semibold">Advanced: create a custom section</summary><p className="mt-2 text-sm text-muted-foreground">Use this when a starter section does not fit. A single page holds one entry; a collection holds many.</p><form onSubmit={createCustom} className="mt-5 space-y-4"><div className="grid gap-3 sm:grid-cols-3"><label className="text-sm font-medium">Section name<input required className={inputClass} value={name} onChange={event => { setName(event.target.value); if (!slugEdited) setSlug(slugFromText(event.target.value)); }} placeholder="Services" /></label><label className="text-sm font-medium">URL name<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" className={inputClass} value={slug} onChange={event => { setSlugEdited(true); setSlug(event.target.value); }} placeholder="services" /></label><label className="text-sm font-medium">Content structure<select className={inputClass} value={mode} onChange={event => setMode(event.target.value as typeof mode)}><option value="collection">Many entries</option><option value="single">One page</option></select></label></div><FieldBuilder fields={fields} onChange={setFields} /><Button disabled={busy || !fields.length}>{busy ? "Creating…" : "Create custom section"}</Button></form></details>
  </div>;
}
