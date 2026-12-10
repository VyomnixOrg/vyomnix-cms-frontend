import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./contact-form";
import styles from "./demo-school.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Demo School | Vinyas Preview", description: "A live school website preview powered by published Vinyas content." };

type PublishedEntry = { data: Record<string, unknown>; publishedAt: string };
type PublishedNotice = { id: string; title: string; body: string; imageUrl: string | null; publishedAt: string };
type PublicData = { about: PublishedEntry[]; head: PublishedEntry[]; staff: PublishedEntry[]; testimonials: PublishedEntry[]; contactInfo: PublishedEntry[]; programs: PublishedEntry[]; faq: PublishedEntry[]; gallery: PublishedEntry[]; publishedNotices: { items: PublishedNotice[] } };
const serverApi = process.env.CMS_API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function loadPublished(): Promise<{ data: PublicData | null; error: boolean }> {
  try {
    const response = await fetch(`${serverApi}/public/demo/demo-school/graphql`, {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store",
      body: JSON.stringify({ query: `query DemoSchool {
        about: publishedEntries(tenantSlug: "demo-school", typeSlug: "about-us") { data publishedAt }
        head: publishedEntries(tenantSlug: "demo-school", typeSlug: "head-message") { data publishedAt }
        staff: publishedEntries(tenantSlug: "demo-school", typeSlug: "staff") { data publishedAt }
        testimonials: publishedEntries(tenantSlug: "demo-school", typeSlug: "testimonials") { data publishedAt }
        contactInfo: publishedEntries(tenantSlug: "demo-school", typeSlug: "contact-info") { data publishedAt }
        programs: publishedEntries(tenantSlug: "demo-school", typeSlug: "programs") { data publishedAt }
        faq: publishedEntries(tenantSlug: "demo-school", typeSlug: "faq") { data publishedAt }
        gallery: publishedEntries(tenantSlug: "demo-school", typeSlug: "gallery") { data publishedAt }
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
    ? value : null;
}
function text(value: unknown, fallback = "") { return typeof value === "string" ? value.trim() : fallback; }
function ordered(items: PublishedEntry[]) { return [...items].sort((a, b) => Number(a.data.displayOrder ?? 999) - Number(b.data.displayOrder ?? 999)); }

export default async function DemoSchoolPage() {
  const { data, error } = await loadPublished();
  const about = data?.about[0];
  const title = text(about?.data.title, "Welcome to Demo School") || "Welcome to Demo School";
  const introduction = text(about?.data.description) || "A welcoming space for curious minds, good questions, and brighter futures. Explore what is happening in our school community.";
  const photo = publicImage(about?.data.photo);
  const head = data?.head[0]?.data;
  const staff = ordered(data?.staff ?? []);
  const testimonials = ordered(data?.testimonials ?? []);
  const programs = ordered(data?.programs ?? []);
  const faq = ordered(data?.faq ?? []);
  const gallery = ordered(data?.gallery ?? []);
  const contactInfo = data?.contactInfo[0]?.data;
  const notices = data?.publishedNotices.items ?? [];

  return <div className={styles.site}>
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/demo-school" className={styles.brand} aria-label="Demo School home"><span className={styles.brandMark}>D<span>✦</span></span><span>Demo<br /><strong>School</strong></span></Link>
        <nav aria-label="Main navigation" className={styles.desktopNav}><a href="#about">About</a>{programs.length > 0 && <a href="#programs">Programs</a>}{staff.length > 0 && <a href="#team">Our team</a>}<a href="#notices">Notices</a><a href="#contact">Contact</a></nav>
        <div className={styles.headerActions}><a href="#contact" className={styles.adminLink}>Get in touch <span aria-hidden="true">↗</span></a><details className={styles.mobileMenu}><summary aria-label="Open school navigation">Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><a href="#about">About</a>{programs.length > 0 && <a href="#programs">Programs</a>}{staff.length > 0 && <a href="#team">Our team</a>}<a href="#notices">Notices</a><a href="#contact">Contact</a><Link href="/login">CMS admin ↗</Link></nav></details></div>
      </div>
    </header>

    <main>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.eyebrowDot} /> A place to learn and belong</p>
            <h1>{title}</h1>
            <p className={styles.heroText}>{introduction}</p>
            <div className={styles.heroActions}><a href="#about" className={styles.primaryAction}>Explore our school <span aria-hidden="true">↗</span></a><a href="#contact" className={styles.secondaryAction}>Get in touch</a></div>
          </div>
          <div className={styles.heroVisual} role="img" aria-label="Colourful classroom ready for learning" style={{ backgroundImage: 'url("/demo-images/school-hero.jpg")' }}><div className={styles.visualCard} aria-hidden="true"><span className={styles.visualStar}>✳</span><span>Discover.<br />Learn.<br /><i>Grow.</i></span></div><span className={styles.visualBadge} aria-hidden="true">Every day<br />is a new start</span></div>
        </div>
      </section>

      <div className={styles.previewBar}><span className={styles.previewPill}>LIVE CMS PREVIEW</span><p>Publish an edit in the admin panel, then refresh this page to see it here.</p><Link href="/login">Open admin ↗</Link></div>

      <section id="about" className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.sectionHeading}><p className={styles.sectionLabel}>01 / OUR SCHOOL</p><h2>A little about us</h2></div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}><p className={styles.largeText}>{title}</p><p>{introduction}</p><a href="#contact" className={styles.textLink}>Ask us a question <span aria-hidden="true">↗</span></a></div>
          <div className={styles.aboutArt} style={{ backgroundImage: `linear-gradient(135deg, rgba(23,62,50,.08), rgba(23,62,50,.4)), url("${photo ?? "/demo-images/school-classroom.jpg"}")` }}><span className={styles.aboutArtLabel}>Made for every learner <span aria-hidden="true">✦</span></span></div>
        </div>
      </section>

      {head && <section className={styles.headSection}><div className={styles.headInner}><div className={styles.headPortrait} style={publicImage(head.photo) ? { backgroundImage: `url("${publicImage(head.photo)}")` } : undefined}><span>{text(head.name).slice(0, 1) || "✦"}</span></div><div><p className={styles.sectionLabel}>02 / FROM OUR HEAD</p><h2>A message from our head</h2><blockquote>“{text(head.message)}”</blockquote><p className={styles.headName}>{text(head.name)} <span>{text(head.role, "School leadership")}</span></p></div></div></section>}

      {programs.length > 0 && <section id="programs" className={styles.section}><div className={styles.sectionHeading}><p className={styles.sectionLabel}>WHAT WE OFFER</p><h2>Programs & opportunities</h2><p>Explore the ways to learn and grow with us.</p></div><div className={styles.programGrid}>{programs.map((entry, index) => { const item = entry.data; const image = publicImage(item.photo) ?? "/demo-images/school-classroom.jpg"; return <article className={styles.programCard} key={`${text(item.name)}-${index}`}><div className={styles.programImage} style={{ backgroundImage: `url("${image}")` }} role="img" aria-label={text(item.name)} /><div><span className={styles.programNumber}>{String(index + 1).padStart(2, "0")}</span><h3>{text(item.name)}</h3><p>{text(item.summary)}</p></div></article>; })}</div></section>}

      {staff.length > 0 && <section id="team" className={`${styles.section} ${styles.teamSection}`}><div className={styles.sectionHeading}><p className={styles.sectionLabel}>03 / THE PEOPLE</p><h2>Meet our team</h2><p>The people who make every school day count.</p></div><div className={styles.peopleGrid}>{staff.map((entry, index) => { const person = entry.data; const portrait = publicImage(person.photo); return <article className={styles.personCard} key={`${text(person.name)}-${index}`}><div className={styles.personPhoto} style={portrait ? { backgroundImage: `url("${portrait}")` } : undefined}>{!portrait && <span>{text(person.name).slice(0, 1)}</span>}</div><div className={styles.personInfo}><h3>{text(person.name)}</h3><p className={styles.personRole}>{text(person.role)}</p>{text(person.bio) && <p className={styles.personBio}>{text(person.bio)}</p>}</div></article>; })}</div></section>}

      {testimonials.length > 0 && <section id="stories" className={styles.storiesSection}><div className={styles.storiesInner}><div className={styles.sectionHeading}><p className={styles.sectionLabel}>04 / OUR COMMUNITY</p><h2>Words from our community</h2></div><div className={styles.storiesGrid}>{testimonials.map((entry, index) => { const story = entry.data; const portrait = publicImage(story.photo); return <figure className={styles.storyCard} key={`${text(story.name)}-${index}`}><span className={styles.quoteMark} aria-hidden="true">“</span><blockquote>{text(story.quote)}</blockquote><figcaption><span className={styles.storyAvatar} style={portrait ? { backgroundImage: `url("${portrait}")` } : undefined} aria-hidden="true">{portrait ? "" : text(story.name).slice(0, 1)}</span><span><strong>{text(story.name)}</strong><span>{text(story.relationship)}</span></span></figcaption></figure>; })}</div></div></section>}

      {gallery.length > 0 && <section id="gallery" className={styles.section}><div className={styles.sectionHeading}><p className={styles.sectionLabel}>LIFE AT OUR SCHOOL</p><h2>Gallery</h2></div><div className={styles.galleryGrid}>{gallery.map((entry, index) => { const item = entry.data; const image = publicImage(item.image); return image && <figure className={styles.galleryCard} key={`${text(item.title)}-${index}`}><div style={{ backgroundImage: `url("${image}")` }} role="img" aria-label={text(item.title)} /><figcaption><strong>{text(item.title)}</strong>{text(item.caption) && <span>{text(item.caption)}</span>}</figcaption></figure>; })}</div></section>}

      <section id="notices" className={`${styles.section} ${styles.noticeSection}`}>
        <div className={styles.sectionHeading}><p className={styles.sectionLabel}>05 / LATEST UPDATES</p><h2>School notices</h2><p>News and announcements, published directly from the CMS.</p></div>
        {notices.length ? <div className={styles.noticeGrid}>{notices.map((notice, index) => <article className={styles.noticeCard} key={notice.id}>
          {publicImage(notice.imageUrl) && <div className={styles.noticeImage} style={{ backgroundImage: `url("${publicImage(notice.imageUrl)}")` }} aria-hidden="true" />}
          <div className={styles.noticeTop}><span>NOTICE {String(index + 1).padStart(2, "0")}</span><time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</time></div>
          <h3>{notice.title}</h3><p>{notice.body}</p><span className={styles.noticeArrow} aria-hidden="true">↗</span>
        </article>)}</div> : <div className={styles.emptyNotices}>There are no published notices yet. Add one in the admin panel to see it here.</div>}
      </section>

      {faq.length > 0 && <section id="faq" className={`${styles.section} ${styles.faqSection}`}><div className={styles.sectionHeading}><p className={styles.sectionLabel}>GOOD TO KNOW</p><h2>Frequently asked questions</h2></div><div className={styles.faqList}>{faq.map((entry, index) => <details key={`${text(entry.data.question)}-${index}`} className={styles.faqItem}><summary>{text(entry.data.question)}</summary><p>{text(entry.data.answer)}</p></details>)}</div></section>}

      <section id="contact" className={styles.contactSection}><div className={styles.contactInner}><div className={styles.contactCopy}><p className={styles.sectionLabel}>06 / SAY HELLO</p><h2>Let&apos;s start a conversation.</h2><p>Have a question for the school? Send a message here. Staff will see it in the CMS contact inbox.</p>{contactInfo && <div className={styles.contactDetails}>{text(contactInfo.email) && <p><strong>Email</strong><span>{text(contactInfo.email)}</span></p>}{text(contactInfo.phone) && <p><strong>Phone</strong><span>{text(contactInfo.phone)}</span></p>}{text(contactInfo.address) && <p><strong>Visit us</strong><span>{text(contactInfo.address)}</span></p>}{text(contactInfo.hours) && <p><strong>Office hours</strong><span>{text(contactInfo.hours)}</span></p>}</div>}<div className={styles.contactAccent} aria-hidden="true">✳</div></div><div className={styles.formCard}><h3>Send us a message</h3><p>We&apos;ll get back to you as soon as we can.</p><ContactForm /></div></div></section>
      {error && <p className={styles.apiError} role="alert">The CMS API is temporarily unavailable, so the latest published content could not be loaded.</p>}
    </main>
    <footer className={styles.footer}><div className={styles.footerInner}><div className={styles.footerIntro}><Link href="/demo-school" className={styles.footerBrand}><span className={styles.brandMark}>D<span>✦</span></span><span>Demo<br /><strong>School</strong></span></Link><p>A welcoming place for curious minds, meaningful learning, and a connected school community.</p></div><div><h2>Explore</h2><nav aria-label="Footer school navigation"><a href="#about">About our school</a>{programs.length > 0 && <a href="#programs">Programs</a>}{staff.length > 0 && <a href="#team">Our team</a>}<a href="#notices">Notices</a><a href="#contact">Contact</a></nav></div><div><h2>Get in touch</h2><div className={styles.footerContact}>{text(contactInfo?.email) && <a href={`mailto:${text(contactInfo?.email)}`}>{text(contactInfo?.email)}</a>}{text(contactInfo?.phone) && <a href={`tel:${text(contactInfo?.phone)}`}>{text(contactInfo?.phone)}</a>}{text(contactInfo?.address) && <span>{text(contactInfo?.address)}</span>}{!text(contactInfo?.email) && !text(contactInfo?.phone) && !text(contactInfo?.address) && <a href="#contact">Send us a message ↗</a>}</div></div></div><div className={styles.footerBottom}><span>Demo School · A Vinyas live site preview</span><div><Link href="/">Explore Vinyas</Link><Link href="/login">CMS admin ↗</Link></div></div></footer>
  </div>;
}
