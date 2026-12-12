"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/common/components/ui/button";
import { createType, graph, listEntries, listTypes, type ContentType } from "@/features/content/api";
import { schoolTemplates } from "@/features/content/schoolTemplates";

const demoSections: Record<string, string[]> = {
  "demo-school": ["about-us", "head-message", "staff", "programs", "testimonials", "gallery", "contact-info"],
  "demo-restaurant": ["about-us", "menu-items", "chefs", "testimonials", "gallery", "contact-info"],
  "demo-clothing-store": ["about-us", "products", "testimonials", "gallery", "contact-info"],
};

export default function ContentPage() {
  const router = useRouter();
  const [models, setModels] = useState<ContentType[]>([]);
  const [tenantSlug, setTenantSlug] = useState("");
  const [published, setPublished] = useState<Record<string, number>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState("");

  useEffect(() => {
    void Promise.all([listTypes(), graph<{ currentTenant: { slug: string } | null }>("query{currentTenant{slug}}")])
      .then(async ([types, result]) => {
        setModels(types);
        setTenantSlug(result.currentTenant?.slug ?? "");
        const related = types.filter(type => demoSections[result.currentTenant?.slug ?? ""]?.includes(type.slug));
        const counts = await Promise.allSettled(related.map(async type => ({ slug: type.slug, count: (await listEntries(type.id)).filter(entry => entry.publishedAt).length })));
        setPublished(Object.fromEntries(counts.filter(item => item.status === "fulfilled").map(item => [item.value.slug, item.value.count])));
      })
      .catch(problem => setError(problem instanceof Error ? problem.message : "Could not load content models"))
      .finally(() => setLoading(false));
  }, []);

  async function addSection(slug: string) {
    const template = schoolTemplates.find(item => item.slug === slug);
    if (!template) return;
    setCreating(slug); setError("");
    try {
      const model = await createType({ name: template.name, description: template.description, slug: template.slug, mode: template.mode, fields: template.fields });
      router.push(`/content/${model.id}?entry=new`);
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Could not add section"); }
    finally { setCreating(""); }
  }

  const sections = demoSections[tenantSlug] ?? [];
  return <div className="space-y-8">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#3b70c2]">Content Models</p><h1 className="font-sans text-4xl font-semibold tracking-tight">Your content architecture</h1><p className="mt-3 text-sm text-muted-foreground">Create models, then add and publish entries your website can query.</p></div><div className="flex flex-wrap gap-2"><Button asChild variant="outline"><Link href="/content/templates">Browse templates</Link></Button><Button asChild><Link href="/content/new">+ New model</Link></Button></div></header>
    {error && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    {!loading && sections.length > 0 && <section className="space-y-4 rounded-xl border border-blue-200 bg-blue-50/60 p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-xl font-semibold text-slate-900">Sections on your demo website</h2><p className="mt-1 max-w-2xl text-sm text-slate-600">The demo layout reads these exact API IDs. Create a section, add an entry, then choose <strong>Save &amp; publish</strong> to make it visible. A custom model stays available through the API, but needs a website section designed to display it.</p></div><Link className="text-sm font-semibold text-blue-800 hover:underline" href={`/${tenantSlug}`} target="_blank">View demo website ↗</Link></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{sections.map(slug => { const template = schoolTemplates.find(item => item.slug === slug); const model = models.find(item => item.slug === slug); if (!template) return null; const count = published[slug] ?? 0; return <div key={slug} className="rounded-lg border bg-white p-4"><div className="flex items-start justify-between gap-2"><strong>{template.name}</strong><span className={`rounded-full px-2 py-1 text-xs font-semibold ${count ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>{count ? `${count} live` : model ? "Needs publishing" : "Not added"}</span></div><p className="mt-1 text-xs text-slate-500">API ID: <code>{slug}</code></p>{model ? <Link className="mt-4 inline-block text-sm font-semibold text-blue-800 hover:underline" href={`/content/${model.id}`}>Edit and publish →</Link> : <button type="button" disabled={!!creating} onClick={() => void addSection(slug)} className="mt-4 text-sm font-semibold text-blue-800 hover:underline disabled:opacity-50">{creating === slug ? "Adding…" : "Add this section →"}</button>}</div>; })}</div></section>}
    {loading ? <p className="text-sm text-muted-foreground">Loading content models…</p> : <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{models.map(model => <Link key={model.id} href={`/content/${model.id}`} className="rounded-xl border bg-card p-5 transition hover:border-blue-400 hover:shadow-sm"><strong className="block text-lg">{model.name}</strong><span className="mt-1 block text-sm text-muted-foreground">{model.mode === "collection" ? "Collection" : "Single entry"} · {model.slug}</span><span className="mt-4 block text-xs text-muted-foreground">{model.fields.length} fields</span></Link>)}{!models.length && !error && <div className="rounded-xl border border-dashed p-8 text-sm text-muted-foreground sm:col-span-2">No content models yet. Create one or start from a template.</div>}</section>}
    <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Connect a website or app</h2><p className="mt-1 text-sm text-muted-foreground">Use the Code Generator inside a model to create a published-content request, then manage its key in Workspace settings.</p><Link className="mt-3 inline-block text-sm font-semibold text-blue-800 hover:underline" href="/settings/api-keys">Manage API keys →</Link></section>
  </div>;
}
