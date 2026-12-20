"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Archive, Box, Check, Clock3, LayoutGrid, Layers3, List, Plus, Search } from "lucide-react";
import { createType, graph, listTypes, type ContentType } from "@/features/content/api";
import { useToast } from "@/common/components/ToastProvider";
import { schoolTemplates } from "@/features/content/schoolTemplates";
import styles from "@/features/content/content-models.module.css";

const demoSections: Record<string, string[]> = {
  "demo-school": ["site-profile", "about-us", "head-message", "staff", "programs", "events", "testimonials", "gallery", "faq"],
  "demo-restaurant": ["site-profile", "about-us", "menu-items", "chefs", "staff", "testimonials", "gallery", "faq"],
  "demo-clothing-store": ["site-profile", "about-us", "products", "testimonials", "gallery", "faq"],
};

function modelStatus(model: ContentType) {
  if (typeof model.publishedEntryCount !== "number") return "Unavailable";
  return model.publishedEntryCount > 0 ? "Published" : "Draft";
}
function updatedDate(value: string | null | undefined) {
  if (!value || Number.isNaN(new Date(value).getTime())) return "—";
  return new Date(value).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
}
function ModelStatus({ model }: { model: ContentType }) {
  const status = modelStatus(model);
  return <span className={`${styles.status} ${status === "Draft" ? styles.draftStatus : status === "Unavailable" ? styles.unknownStatus : ""}`} title={status === "Published" ? "This model has published entries" : status === "Draft" ? "This model has no published entries" : "Publication information is unavailable"}>{status}</span>;
}

export default function ContentPage() {
  const showToast = useToast();
  const router = useRouter();
  const [models, setModels] = useState<ContentType[]>([]);
  const [tenantSlug, setTenantSlug] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState<"table" | "grid">("table");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState("");
  const load = useCallback(async () => {
    try {
      const [types, result] = await Promise.all([listTypes(), graph<{ currentTenant: { slug: string } | null }>("query{currentTenant{slug}}")]);
      setModels(types); setTenantSlug(result.currentTenant?.slug ?? ""); setError("");
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Could not load content models"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function addSection(slug: string) {
    const template = schoolTemplates.find(item => item.slug === slug);
    if (!template) return;
    setCreating(slug); setError("");
    try {
      const model = await createType({ name: template.name, description: template.description, slug: template.slug, mode: template.mode, fields: template.fields });
      showToast("Section added. Add an entry to publish it.");
      router.push(`/content/${model.id}?entry=new`);
    } catch (problem) { const message = problem instanceof Error ? problem.message : "Could not add section"; setError(message); showToast(message, "error"); }
    finally { setCreating(""); }
  }

  const sections = demoSections[tenantSlug] ?? [];
  const profileModel = models.find(model => model.slug === "site-profile");
  const statisticsAvailable = models.every(model => typeof model.publishedEntryCount === "number" && typeof model.draftEntryCount === "number");
  const visible = models.filter(model => `${model.name} ${model.slug} ${model.description}`.toLowerCase().includes(query.trim().toLowerCase()) && (filter === "all" || filter === model.mode || filter === modelStatus(model).toLowerCase()));
  const summaries = [
    { label: "Total Models", icon: Box, value: loading ? "—" : models.length, detail: "Content model structures in this workspace" },
    { label: "Published", icon: Check, value: loading || !statisticsAvailable ? "—" : models.reduce((sum, model) => sum + (model.publishedEntryCount ?? 0), 0), detail: "Published entries across all models" },
    { label: "Drafts", icon: Clock3, value: loading || !statisticsAvailable ? "—" : models.reduce((sum, model) => sum + (model.draftEntryCount ?? 0), 0), detail: "Entries that have not been published" },
    { label: "Archived", icon: Archive, value: "—", detail: "Archiving is not available in this workspace" },
  ];
  return <div className={styles.page}>
    <header><p className={styles.eyebrow}>Content Management</p><h1>Content Models</h1><p className={styles.introduction}>Manage the structures that power your website.</p></header>
    <div className={styles.toolbar}>
      <div className={styles.searchFilters}><label className={styles.search}><Search size={20} aria-hidden="true" /><input type="search" aria-label="Search content models" placeholder="Search content models…" value={query} onChange={event => setQuery(event.target.value)} /></label><select className={styles.filter} aria-label="Filter content models" value={filter} onChange={event => setFilter(event.target.value)}><option value="all">All Models</option><option value="single">Single entry</option><option value="collection">Collection</option><option value="published">Published</option><option value="draft">Draft</option></select></div>
      <div className={styles.viewSwitch} role="group" aria-label="Model display"><div><button type="button" aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><LayoutGrid size={19} /></button><button type="button" aria-label="Table view" aria-pressed={view === "table"} onClick={() => setView("table")}><List size={20} /></button></div></div>
      <Link className={styles.primaryButton} href="/content/new"><Plus size={16} /> New model</Link>
    </div>
    <div className={styles.summary} aria-label="Content overview">{summaries.map(summary => <div className={styles.summaryCard} key={summary.label} title={summary.detail}><span className={styles.summaryIcon}><summary.icon size={25} /></span><div><strong>{error ? "—" : summary.value}</strong><p>{summary.label}</p>{summary.label === "Archived" && <small>Not available</small>}</div></div>)}</div>
    {!loading && !error && profileModel && <div className={styles.profileCallout}><div><strong>Keep your website details current</strong><p>Update your public name, image, location, phone, and email in one place. Publish changes to show them on your website.</p></div><Link href={`/content/${profileModel.id}`}>Edit site profile →</Link></div>}
    {error && <div role="alert" className={styles.error}><p>{error}</p><button type="button" className={styles.secondaryButton} onClick={() => { setLoading(true); void load(); }}>Try again</button></div>}
    {loading ? <p role="status" className={styles.loading}>Loading content models…</p> : !error && <>
      {visible.length ? view === "table" ? <div className={styles.tableShell} role="region" aria-label="Content models table" tabIndex={0}><table className={styles.table}><caption className="sr-only">Content models in this workspace</caption><thead><tr><th scope="col">Model</th><th scope="col">Type</th><th scope="col">Fields</th><th scope="col">Last Updated</th><th scope="col">Status</th></tr></thead><tbody>{visible.map(model => <tr key={model.id}><td><Link href={`/content/${model.id}`}>{model.name}</Link></td><td><span className={`${styles.typeBadge} ${model.mode === "collection" ? styles.collectionBadge : ""}`}>{model.mode === "single" ? "Single entry" : "Collection"}</span></td><td>{model.fields.length} {model.fields.length === 1 ? "field" : "fields"}</td><td>{model.updatedAt ? <time dateTime={model.updatedAt}>{updatedDate(model.updatedAt)}</time> : "—"}</td><td><ModelStatus model={model} /></td></tr>)}</tbody></table></div> : <div className={styles.modelGrid}>{visible.map(model => <article className={styles.modelCard} key={model.id}><div className={styles.cardTop}><Layers3 size={23} /><ModelStatus model={model} /></div><Link href={`/content/${model.id}`}>{model.name}</Link><p>{model.description || model.slug}</p><div><span className={`${styles.typeBadge} ${model.mode === "collection" ? styles.collectionBadge : ""}`}>{model.mode === "single" ? "Single entry" : "Collection"}</span><span>{model.fields.length} fields</span></div><p>Updated {updatedDate(model.updatedAt)}</p></article>)}</div> : <div className={styles.emptyState}><Layers3 size={32} /><h2>{models.length ? "No matching models" : "Your first model starts here"}</h2><p>{models.length ? "Try a different search or filter to find your content model." : "Create a model to give your website’s content a home."}</p>{models.length ? <button type="button" className={styles.secondaryButton} onClick={() => { setQuery(""); setFilter("all"); }}>Clear filters</button> : <Link href="/content/new" className={styles.primaryButton}><Plus size={16} /> Create a model</Link>}</div>}
      <p role="status" className={styles.resultNote}>{visible.length} of {models.length} models · Published and draft totals count entries. Model status reflects whether it has published entries.</p>
      {sections.length > 0 && <details className={styles.demoSections}><summary>Sections on your demo website</summary><div>{sections.map(slug => { const template = schoolTemplates.find(item => item.slug === slug); const model = models.find(item => item.slug === slug); return template && <article className={styles.demoCard} key={slug}><h3>{template.name}</h3><p>{model ? `${model.publishedEntryCount ?? 0} published entries` : "Not added yet"}</p>{model ? <Link href={`/content/${model.id}`}>Edit and publish →</Link> : <button type="button" disabled={!!creating} onClick={() => void addSection(slug)}>{creating === slug ? "Adding…" : "Add this section →"}</button>}</article>; })}</div></details>}
    </>}
    <footer className={styles.pageFooter}><Link href="/content/templates">Browse templates</Link><Link href="/settings/api-keys">Manage API keys</Link>{sections.length > 0 && <Link href={`/${tenantSlug}`} target="_blank" rel="noreferrer">View demo website ↗</Link>}</footer>
  </div>;
}
