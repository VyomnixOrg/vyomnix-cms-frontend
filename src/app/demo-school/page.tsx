import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./contact-form";
import styles from "./demo-school.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Demo School | Vyomnix CMS Preview", description: "A live school website preview powered by published Vyomnix CMS content." };

type PublishedEntry = { data: Record<string, unknown>; publishedAt: string };
type PublishedNotice = { id: string; title: string; body: string; imageUrl: string | null; publishedAt: string };
type PublicData = { publishedEntries: PublishedEntry[]; publishedNotices: { items: PublishedNotice[] } };
const publicApi = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const serverApi = process.env.CMS_API_INTERNAL_URL ?? publicApi;

async function loadPublished(): Promise<{ data: PublicData | null; error: boolean }> {
  try {
    const response = await fetch(`${serverApi}/public/graphql`, {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store",
      body: JSON.stringify({ query: `query DemoSchool {
        publishedEntries(tenantSlug: "demo-school", typeSlug: "about-us") { data publishedAt }
        publishedNotices(tenantSlug: "demo-school", limit: 12) { items { id title body imageUrl publishedAt } }
      }` }),
    });
    if (!response.ok) throw new Error(`Public API returned ${response.status}`);
    const result = await response.json() as { data?: PublicData; errors?: unknown[] };
    if (!result.data || result.errors?.length) throw new Error("Public content could not load");
    return { data: result.data, error: false };
  } catch { return { data: null, error: true }; }
}

function publicImage(value: unknown) {
  return typeof value === "string" && /^\/public\/assets\/[a-f\d]{24}$/.test(value)
    ? `${publicApi.replace(/\/$/, "")}${value}` : null;
}

export default async function DemoSchoolPage() {
  const { data, error } = await loadPublished();
  const about = data?.publishedEntries[0];
  const title = typeof about?.data.title === "string" && about.data.title.trim() ? about.data.title : "Welcome to Demo School";
  const photo = publicImage(about?.data.photo);
  const notices = data?.publishedNotices.items ?? [];

  return <div className={styles.site}>
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/demo-school" className={styles.brand} aria-label="Demo School home"><span className={styles.brandMark}>D<span>✦</span></span><span>Demo<br /><strong>School</strong></span></Link>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#notices">Notices</a><a href="#contact">Contact</a></nav>
        <Link href="/login" className={styles.adminLink}>CMS admin <span aria-hidden="true">↗</span></Link>
      </div>
    </header>

    <main>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.eyebrowDot} /> A place to learn and belong</p>
            <h1>{title}</h1>
            <p className={styles.heroText}>A welcoming space for curious minds, good questions, and brighter futures. Explore what is happening in our school community.</p>
            <div className={styles.heroActions}><a href="#about" className={styles.primaryAction}>Explore our school <span aria-hidden="true">↗</span></a><a href="#contact" className={styles.secondaryAction}>Get in touch</a></div>
          </div>
          <div className={styles.heroVisual} aria-hidden="true"><div className={styles.visualOrbit} /><div className={styles.visualCard}><span className={styles.visualStar}>✳</span><span>Discover.<br />Learn.<br /><i>Grow.</i></span></div><span className={styles.visualBadge}>Every day<br />is a new start</span></div>
        </div>
      </section>

      <div className={styles.previewBar}><span className={styles.previewPill}>LIVE CMS PREVIEW</span><p>Publish an edit in the admin panel, then refresh this page to see it here.</p><Link href="/login">Open admin ↗</Link></div>

      <section id="about" className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.sectionHeading}><p className={styles.sectionLabel}>01 / OUR SCHOOL</p><h2>A little about us</h2></div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}><p className={styles.largeText}>{title}</p><p>This area reads the published <strong>About us</strong> entry from the CMS. Change its title in the admin panel and publish to see this demo update.</p><a href="#contact" className={styles.textLink}>Ask us a question <span aria-hidden="true">↗</span></a></div>
          <div className={styles.aboutArt} style={photo ? { backgroundImage: `linear-gradient(135deg, rgba(23,62,50,.18), rgba(23,62,50,.55)), url("${photo}")` } : undefined}><span className={styles.aboutArtLabel}>Made for every learner <span aria-hidden="true">✦</span></span></div>
        </div>
      </section>

      <section id="notices" className={`${styles.section} ${styles.noticeSection}`}>
        <div className={styles.sectionHeading}><p className={styles.sectionLabel}>02 / LATEST UPDATES</p><h2>School notices</h2><p>News and announcements, published directly from the CMS.</p></div>
        {notices.length ? <div className={styles.noticeGrid}>{notices.map((notice, index) => <article className={styles.noticeCard} key={notice.id}>
          {publicImage(notice.imageUrl) && <div className={styles.noticeImage} style={{ backgroundImage: `url("${publicImage(notice.imageUrl)}")` }} aria-hidden="true" />}
          <div className={styles.noticeTop}><span>NOTICE {String(index + 1).padStart(2, "0")}</span><time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</time></div>
          <h3>{notice.title}</h3><p>{notice.body}</p><span className={styles.noticeArrow} aria-hidden="true">↗</span>
        </article>)}</div> : <div className={styles.emptyNotices}>There are no published notices yet. Add one in the admin panel to see it here.</div>}
      </section>

      <section id="contact" className={styles.contactSection}><div className={styles.contactInner}><div className={styles.contactCopy}><p className={styles.sectionLabel}>03 / SAY HELLO</p><h2>Let&apos;s start a conversation.</h2><p>Have a question for the school? Send a message here. Staff will see it in the CMS contact inbox.</p><div className={styles.contactAccent} aria-hidden="true">✳</div></div><div className={styles.formCard}><h3>Send us a message</h3><p>We&apos;ll get back to you as soon as we can.</p><ContactForm /></div></div></section>
      {error && <p className={styles.apiError} role="alert">The CMS API is temporarily unavailable, so the latest published content could not be loaded.</p>}
    </main>
    <footer className={styles.footer}><div><strong>Demo School</strong><span>A public website preview powered by Vyomnix CMS.</span></div><Link href="/">Back to Vyomnix CMS</Link></footer>
  </div>;
}
