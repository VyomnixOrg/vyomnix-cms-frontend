import Link from "next/link";
import { ContactForm } from "./site-contact-form";
import styles from "./demo-sites.module.css";

type Entry = { data: Record<string, unknown> };
type Notice = { id: string; title: string; body: string; publishedAt: string };
type PublicData = { about: Entry[]; contact: Entry[]; items: Entry[]; testimonials: Entry[]; gallery: Entry[]; notices: { items: Notice[] } };
type Kind = "restaurant" | "clothing";

const api = process.env.CMS_API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const config = {
  restaurant: { slug: "demo-restaurant", brand: "Saffron & Stone", eyebrow: "A TABLE FOR EVERY STORY", title: "Good food. Good company.", intro: "Seasonal plates, generous hospitality, and a little reason to stay longer.", itemSlug: "menu-items", itemTitle: "From our kitchen", itemLabel: "THE MENU", action: "Explore the menu", contactTitle: "Make a plan to join us", sample: [{ name: "The house special", summary: "A seasonal favourite, made fresh each day.", price: 850, currency: "NPR", category: "Main" }, { name: "Garden plate", summary: "Fresh, colourful ingredients with a bright finish.", price: 620, currency: "NPR", category: "Vegetarian" }, { name: "Something sweet", summary: "The perfect ending to a slow meal.", price: 390, currency: "NPR", category: "Dessert" }] },
  clothing: { slug: "demo-clothing-store", brand: "THREAD / FORM", eyebrow: "THE NEW EVERYDAY", title: "Wear what feels like you.", intro: "Thoughtful pieces for real days, wherever they take you.", itemSlug: "products", itemTitle: "The current edit", itemLabel: "THE COLLECTION", action: "Explore the collection", contactTitle: "Need a hand finding your fit?", sample: [{ name: "Everyday shirt", summary: "An easy essential with a relaxed shape.", price: 2400, currency: "NPR", category: "Tops" }, { name: "Weekend layer", summary: "Lightweight comfort for changing plans.", price: 3800, currency: "NPR", category: "Layers" }, { name: "Classic trouser", summary: "A considered staple that goes with everything.", price: 3200, currency: "NPR", category: "Bottoms" }] },
} as const;

function str(value: unknown, fallback = "") { return typeof value === "string" ? value.trim() || fallback : fallback; }
function image(value: unknown) { return typeof value === "string" && /^\/public\/assets\/[a-f\d]{24}$/.test(value) ? value : null; }
function ordered(entries: Entry[]) { return [...entries].sort((a, b) => Number(a.data.displayOrder ?? 999) - Number(b.data.displayOrder ?? 999)); }
function price(value: unknown, currency: unknown) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return "";
  return `${str(currency, "NPR")} ${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

async function load(kind: Kind): Promise<{ data: PublicData | null; error: boolean }> {
  const { slug, itemSlug } = config[kind];
  try {
    const response = await fetch(`${api}/public/graphql`, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", body: JSON.stringify({ query: `query DemoSite($tenant: String!, $items: String!) {
      about: publishedEntries(tenantSlug: $tenant, typeSlug: "about-us") { data }
      contact: publishedEntries(tenantSlug: $tenant, typeSlug: "contact-info") { data }
      items: publishedEntries(tenantSlug: $tenant, typeSlug: $items) { data }
      testimonials: publishedEntries(tenantSlug: $tenant, typeSlug: "testimonials") { data }
      gallery: publishedEntries(tenantSlug: $tenant, typeSlug: "gallery") { data }
      notices: publishedNotices(tenantSlug: $tenant, limit: 6) { items { id title body publishedAt } }
    }`, variables: { tenant: slug, items: itemSlug } }) });
    if (!response.ok) throw new Error("Could not load published content");
    const result = await response.json() as { data?: PublicData; errors?: unknown[] };
    if (!result.data || result.errors?.length) throw new Error("Could not load published content");
    return { data: result.data, error: false };
  } catch { return { data: null, error: true }; }
}

export async function DemoSite({ kind }: { kind: Kind }) {
  const c = config[kind];
  const { data, error } = await load(kind);
  const about = data?.about[0]?.data;
  const contact = data?.contact[0]?.data;
  const realItems = ordered(data?.items ?? []);
  const items: Record<string, unknown>[] = realItems.length ? realItems.map(entry => entry.data) : c.sample.map(item => ({ ...item }));
  const gallery = ordered(data?.gallery ?? []).filter(entry => image(entry.data.image));
  const testimonials = ordered(data?.testimonials ?? []);
  const notices = data?.notices.items ?? [];
  const hasPublished = Boolean(about || contact || realItems.length || gallery.length || testimonials.length || notices.length);
  const heroImage = image(about?.photo) ?? image(gallery[0]?.data.image);
  return <div className={`${styles.site} ${kind === "restaurant" ? styles.restaurant : styles.clothing}`}>
    <div className={styles.topline}><span>VYOMNIX CMS · LIVE SITE DEMO</span><Link href="/login">Manage content ↗</Link></div>
    <header className={styles.header}><Link className={styles.brand} href={`/${c.slug}`}>{c.brand}</Link><nav aria-label="Main navigation"><a href="#story">Our story</a><a href="#featured">{kind === "restaurant" ? "Menu" : "Shop"}</a><a href="#updates">Updates</a><a href="#contact">Contact</a></nav><a className={styles.headerCta} href="#contact">{kind === "restaurant" ? "Get in touch" : "Ask us"} <span>↗</span></a></header>
    <main>
      <section className={styles.hero}><div className={styles.heroCopy}><p className={styles.eyebrow}>{c.eyebrow}</p><h1>{str(about?.title, c.title)}</h1><p>{str(about?.description, c.intro)}</p><div className={styles.heroActions}><a className={styles.primary} href="#featured">{c.action} <span>↗</span></a><a className={styles.underlined} href="#story">Our story</a></div><div className={styles.heroFoot}><span>01 / 03</span><span>{kind === "restaurant" ? "MADE TO SHARE" : "MADE TO WEAR"}</span></div></div><div className={styles.heroVisual} style={heroImage ? { backgroundImage: `url("${heroImage}")` } : undefined}><span className={styles.visualStamp}>{kind === "restaurant" ? "FRESHLY MADE ✳" : "THE EVERYDAY EDIT ✳"}</span><span className={styles.visualWord}>{kind === "restaurant" ? "SAVOR" : "FORM"}</span></div></section>
      <div className={styles.previewNote}><span className={styles.liveDot} /> Published CMS content appears here after refresh. {!hasPublished && <strong>Sample content is shown until this demo tenant publishes its first entry.</strong>}{error && <strong> The CMS API is unavailable right now.</strong>}</div>
      <section id="story" className={styles.story}><div><p className={styles.kicker}>01 / OUR STORY</p><h2>{kind === "restaurant" ? "A place to come together." : "Made for all your days."}</h2></div><div><p>{str(about?.description, c.intro)}</p><a href="#contact">More about us <span>↗</span></a></div></section>
      <section id="featured" className={styles.featured}><div className={styles.sectionHead}><div><p className={styles.kicker}>02 / {c.itemLabel}</p><h2>{c.itemTitle}</h2></div><p>{kind === "restaurant" ? "A taste of what we love to serve." : "Pieces to reach for again and again."}</p></div><div className={styles.itemGrid}>{items.map((item, index) => { const itemImage = image(item.photo); return <article className={styles.item} key={`${str(item.name)}-${index}`}><div className={styles.itemVisual} style={itemImage ? { backgroundImage: `url("${itemImage}")` } : undefined}><span>{str(item.category, kind === "restaurant" ? "Kitchen" : "Collection")}</span>{!itemImage && <b aria-hidden="true">{kind === "restaurant" ? "✳" : "◇"}</b>}</div><div className={styles.itemInfo}><div><h3>{str(item.name)}</h3><p>{str(item.summary)}</p></div><strong>{price(item.price, item.currency)}</strong></div></article>; })}</div>{!realItems.length && <p className={styles.sampleLabel}>Sample items · Add and publish {kind === "restaurant" ? "Menu items" : "Products"} in the CMS to replace these.</p>}</section>
      {gallery.length > 0 && <section className={styles.gallery}><div className={styles.sectionHead}><div><p className={styles.kicker}>A CLOSER LOOK</p><h2>In pictures</h2></div></div><div className={styles.galleryGrid}>{gallery.slice(0, 4).map((entry, index) => <figure key={index}><div style={{ backgroundImage: `url("${image(entry.data.image)}")` }} role="img" aria-label={str(entry.data.title, "Gallery photo")} /><figcaption>{str(entry.data.title)}</figcaption></figure>)}</div></section>}
      {testimonials.length > 0 && <section className={styles.quotes}><p className={styles.kicker}>KIND WORDS</p><h2>From our community</h2><div className={styles.quoteGrid}>{testimonials.slice(0, 3).map((entry, index) => <blockquote key={index}><span aria-hidden="true">“</span><p>{str(entry.data.quote)}</p><footer>{str(entry.data.name)}{str(entry.data.relationship) && ` · ${str(entry.data.relationship)}`}</footer></blockquote>)}</div></section>}
      <section id="updates" className={styles.updates}><div className={styles.sectionHead}><div><p className={styles.kicker}>03 / WHAT&apos;S NEW</p><h2>Latest updates</h2></div></div>{notices.length ? <div className={styles.noticeGrid}>{notices.map(notice => <article key={notice.id}><time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</time><h3>{notice.title}</h3><p>{notice.body}</p></article>)}</div> : <p className={styles.empty}>No published notices yet. Add one in the CMS to show it here.</p>}</section>
      <section id="contact" className={styles.contact}><div><p className={styles.kicker}>LET&apos;S TALK</p><h2>{c.contactTitle}</h2><p>Send a message and it will appear in this site&apos;s CMS inbox.</p>{contact && <div className={styles.contactDetails}>{str(contact.email) && <a href={`mailto:${str(contact.email)}`}>{str(contact.email)}</a>}{str(contact.phone) && <a href={`tel:${str(contact.phone)}`}>{str(contact.phone)}</a>}{str(contact.address) && <span>{str(contact.address)}</span>}{str(contact.hours) && <span>{str(contact.hours)}</span>}</div>}</div><div className={styles.formShell}>{hasPublished ? <ContactForm tenantSlug={c.slug} /> : <div className={styles.formPlaceholder}><strong>Contact form preview</strong><p>Create this demo tenant and publish its first content entry to receive messages here.</p><Link href="/login">Open CMS admin ↗</Link></div>}</div></section>
    </main><footer className={styles.footer}><strong>{c.brand}</strong><span>Demo site powered by Vyomnix CMS</span><Link href="/">All demos ↗</Link></footer>
  </div>;
}
