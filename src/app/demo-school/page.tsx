/* eslint-disable @next/next/no-img-element -- Exported SVGs retain their original intrinsic dimensions. */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Leaf, Search } from "lucide-react";
import { ContactForm, UpdatesForm } from "./contact-form";
import { MobileSchoolNavigation, ParentTestimonials, SchoolGallery, SchoolNotices } from "./school-sections";
import { asset, images, ordered, publicImage, sampleEvents, sampleFaq, sampleGallery, sampleNotices, samplePrograms, sampleStories, text, upcomingEvents, type PublishedEntry, type SchoolNotice } from "./school-content";
import styles from "./demo-school.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Demo School | Vinyas Preview",
  description: "A place to learn and belong. Explore Demo School's programs, campus life, and admissions, powered by Vinyas.",
};

type PublicData = {
  about: PublishedEntry[]; head: PublishedEntry[]; staff: PublishedEntry[];
  testimonials: PublishedEntry[]; contactInfo: PublishedEntry[]; siteProfile: PublishedEntry[]; programs: PublishedEntry[];
  faq: PublishedEntry[]; gallery: PublishedEntry[]; events: PublishedEntry[]; publishedNotices: { items: SchoolNotice[] };
};
const serverApi = process.env.CMS_API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function loadPublished(): Promise<PublicData | null> {
  try {
    const response = await fetch(`${serverApi}/public/demo/demo-school/graphql`, {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ query: `query DemoSchool {
        about: publishedEntries(tenantSlug: "demo-school", typeSlug: "about-us") { data publishedAt }
        head: publishedEntries(tenantSlug: "demo-school", typeSlug: "head-message") { data publishedAt }
        staff: publishedEntries(tenantSlug: "demo-school", typeSlug: "staff") { data publishedAt }
        testimonials: publishedEntries(tenantSlug: "demo-school", typeSlug: "testimonials") { data publishedAt }
        contactInfo: publishedEntries(tenantSlug: "demo-school", typeSlug: "contact-info") { data publishedAt }
        siteProfile: publishedEntries(tenantSlug: "demo-school", typeSlug: "site-profile") { data publishedAt }
        programs: publishedEntries(tenantSlug: "demo-school", typeSlug: "programs") { data publishedAt }
        faq: publishedEntries(tenantSlug: "demo-school", typeSlug: "faq") { data publishedAt }
        gallery: publishedEntries(tenantSlug: "demo-school", typeSlug: "gallery") { data publishedAt }
        events: publishedEntries(tenantSlug: "demo-school", typeSlug: "events") { data publishedAt }
        publishedNotices(tenantSlug: "demo-school", limit: 12) { items { id title body imageUrl publishedAt } }
      }` }),
    });
    if (!response.ok) return null;
    const result = await response.json() as { data?: PublicData; errors?: unknown[] };
    return result.errors?.length ? null : result.data ?? null;
  } catch { return null; }
}

const navigation = [
  ["Home", "#home"], ["About Us", "#about"], ["Academics", "#programs"],
  ["School Life", "#gallery"], ["Notices and Events", "#notices"], ["FAQ", "#faq"], ["Contact Us", "#contact"],
] as const;
const statistics = [
  ["25+", "Years of Learning", "f8c7c385dbd141c4.svg"],
  ["1,200+", "Happy Learners", "b45d37705e56494b.svg"],
  ["40+", "Dedicated Educators", "8bc02f99f5f5b9ae.svg"],
  ["100%", "Safe & Supportive Campus", "6907d7df4a3975ba.svg"],
];
const values = [
  ["Our Vision", "Independent thinkers with compassionate hearts.", "vision.svg"],
  ["Our Mission", "Inquiry-led learning paired with personal care.", "values.svg"],
  ["Our Values", "Curiosity, integrity, empathy, and stewardship.", "mission.svg"],
];
const benefits = [
  ["Academic Excellence", "Inquiry-driven curriculum building deep conceptual mastery.", "fa02b1435db06ab3.svg"],
  ["Experienced Faculty", "Caring educators who mentor each student personally.", "f35094467295d936.svg"],
  ["Safe & Caring Environment", "Welcoming, supported campus with student wellness at heart.", "8fd20afcaa6536c0.svg"],
  ["Holistic Development", "Balanced focus on sports, music, arts, and leadership.", "84245ea250aa3a10.svg"],
  ["Modern Infrastructure", "Sunlit classrooms, science labs, library, and green fields.", "5942c6034cb5d566.svg"],
  ["Supportive Community", "Strong parent–teacher partnerships and open communication.", "51f4728c582cc554.svg"],
];
const admissionSteps = [
  ["Submit Enquiry", "Share your child's grade interest and contact details online."],
  ["Complete Application", "Upload required documents and pick a preferred campus tour slot."],
  ["Attend Interaction", "Meet our welcoming faculty for a friendly student conversation."],
  ["Confirm Admission", "Finalize enrollment and join the Demo School family."],
];

function Brand({ footer = false, name = "Demo School", image }: { footer?: boolean; name?: string; image?: string | null }) {
  return <Link href="#home" className={`${styles.brand} ${footer ? styles.footerBrand : ""}`} aria-label={`${name} home`}>
    {image ? <Image src={image} alt="" width={40} height={40} unoptimized className={styles.brandImage} /> : <span className={styles.brandMark}>{name.slice(0, 1)}<span aria-hidden="true">✦</span></span>}
    <span><strong>{name}</strong><small>Learn · Grow · Achieve</small></span>
  </Link>;
}

export default async function DemoSchoolPage() {
  const data = await loadPublished();
  const about = data?.about[0]?.data;
  const introduction = text(about?.description, "At Demo School, we nurture curious minds, build confidence, and create a brighter future. Explore our programs from Early Years through +2.");
  const title = text(about?.title);
  const head = data?.head[0]?.data;
  const staff = ordered(data?.staff ?? []);
  const programs = ordered(data ? data.programs : samplePrograms);
  const faq = ordered(data ? data.faq : sampleFaq);
  const events = upcomingEvents(data?.events ?? sampleEvents());
  const notices = (data ? data.publishedNotices.items : sampleNotices).map(notice => ({ ...notice, imageUrl: publicImage(notice.imageUrl) }));
  const gallery = data ? ordered(data.gallery).flatMap(({ data: item }) => {
    const image = publicImage(item.image);
    return image ? [{ title: text(item.title, "School life"), image, caption: text(item.caption), category: text(item.category, "Campus Life") }] : [];
  }) : sampleGallery;
  const stories = data ? ordered(data.testimonials).map(({ data: item }) => ({ name: text(item.name), quote: text(item.quote), relationship: text(item.relationship), photo: publicImage(item.photo) })) : sampleStories;
  const contact = data?.contactInfo[0]?.data;
  const profile = data?.siteProfile?.[0]?.data;
  const siteName = text(profile?.name, "Demo School");
  const profileImage = publicImage(profile?.profileImage);
  const address = text(profile?.address, text(contact?.address, data ? "" : "123 Learning Lane, Green Valley"));
  const phone = text(profile?.phone, text(contact?.phone, data ? "" : "+91 00000 00000"));
  const email = text(profile?.email, text(contact?.email, data ? "" : "admissions@demoschool.edu"));
  const hours = text(profile?.hours, text(contact?.hours, data ? "" : "Mon – Fri, 8:00 AM – 4:00 PM"));
  const programImages = [images.earlyYears, images.primary, images.secondary, images.senior];
  const contactRows = [
    [address, "6d5d88c5e255fe6e.svg", undefined],
    [phone, "37a05a8baf3d88ad.svg", `tel:${phone.replace(/[^+\d]/g, "")}`],
    [email, "e44591a17c44d8ad.svg", `mailto:${email}`],
    [hours, "c97d94b07a696aaa.svg", undefined],
  ];

  return <div className={styles.site} id="home">
    <a href="#main" className={styles.skipLink}>Skip to content</a>
    <div className={styles.announcement}><div className={styles.announcementInner}><p><span>Admissions Open</span> Admissions Open for 2026–27 | Build a brighter future with us!</p><Link href="/demo-sites">A Vinyas demo <ArrowUpRight size={12} /></Link></div></div>
    <header className={styles.header}><div className={styles.headerInner}>
      <Brand name={siteName} image={profileImage} />
      <nav className={styles.desktopNav} aria-label="Main navigation">{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className={styles.headerActions}><a href="#notices" className={styles.searchButton} aria-label="Search school notices"><Search size={16} /></a><a href="#contact" className={styles.primaryAction}>Enquire Now <ArrowUpRight size={16} /></a>
        <MobileSchoolNavigation links={navigation} />
      </div>
    </div></header>
    <main id="main">
      <section className={styles.hero} aria-labelledby="hero-title">
        <img className={styles.heroLeaf} src={asset("af5b237b645d09db.svg")} alt="" />
        <div className={styles.heroInner}><div className={styles.heroCopy}>
          <p className={styles.eyebrow}><Leaf size={14} aria-hidden="true" /> Welcome to {siteName}</p>
          <h1 id="hero-title">{title || <>A Place to Learn <br />and <em>Belong.</em></>}</h1>
          <p className={styles.heroText}>{introduction}</p>
          <a href="#about" className={styles.primaryAction}>Explore Our School <ArrowUpRight size={16} /></a>
        </div><div className={styles.heroVisual}><Image src={images.hero} alt="Demo School campus with gardens and students arriving for the day" fill priority unoptimized sizes="(max-width: 800px) 100vw, 600px" /></div></div>
      </section>
      <div className={styles.stats}>{statistics.map(([number, label, icon]) => <div className={styles.stat} key={label}><span className={styles.statIcon}><img src={asset(icon)} alt="" /></span><span><strong>{number}</strong><small>{label}</small></span></div>)}</div>

      <section id="about" className={styles.aboutSection} aria-labelledby="about-title"><div className={styles.aboutInner}>
        <div className={styles.aboutImage}><Image src={publicImage(about?.photo) ?? images.campus} alt="Demo School campus building and gardens" fill unoptimized={!publicImage(about?.photo)} sizes="(max-width: 800px) 100vw, 600px" /></div>
        <div className={styles.aboutCopy}><h2 id="about-title">Growing Curious Minds <br />for a Better Tomorrow.</h2><p>{text(about?.description, "Demo School is more than just a school — it's a community where every child can thrive, explore their potential, and achieve their dreams.")}</p>
          <div className={styles.valuesGrid}>{values.map(([name, description, icon]) => <article key={name}><img src={asset(icon)} alt="" /><h3>{name}</h3><p>{description}</p></article>)}</div>
          <a href="#programs" className={styles.greenAction}>Learn More <ArrowRight size={16} /></a>
        </div>
      </div></section>

      <section id="programs" className={styles.programSection} aria-labelledby="programs-title"><div className={styles.container}>
        <div className={styles.sectionHeading}><h2 id="programs-title">Learning Beyond Classrooms.</h2><a href="#contact" className={styles.textLink}>View All Programs <ArrowRight size={16} /></a></div>
        <div className={styles.programGrid}>{programs.map(({ data: item }, index) => <article className={styles.programCard} key={`${text(item.name)}-${index}`}>
          <div className={`${styles.programImage} ${publicImage(item.photo) ? "" : styles[`programImage${index % 4}`]}`}><Image src={publicImage(item.photo) ?? programImages[index % 4]} alt={text(item.name, "Learning at Demo School")} fill unoptimized={!publicImage(item.photo)} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 290px" /></div>
          <div className={styles.programCopy}>{text(item.age) && <span className={styles.programAge}>{text(item.age)}</span>}<h3>{text(item.name)}</h3><p>{text(item.summary)}</p><a href="#contact" className={styles.textLink}>Explore Program <ArrowRight size={14} /></a></div>
        </article>)}</div>
        {!programs.length && <p className={styles.emptyState}>Our programs will appear here when published. Contact the school for details.</p>}
      </div></section>

      <section className={styles.benefitsSection} aria-labelledby="benefits-title"><div className={styles.container}><h2 id="benefits-title">Designed for holistic student <br />growth</h2><div className={styles.benefitsGrid}>{benefits.map(([name, description, icon]) => <article key={name}><img src={asset(icon)} alt="" /><div><h3>{name}</h3><p>{description}</p></div></article>)}</div></div></section>

      <section id="gallery" className={styles.gallerySection} aria-label="School life gallery"><div className={styles.galleryContainer}><SchoolGallery photos={gallery} /></div></section>

      <section id="admissions" className={styles.admissionsSection} aria-labelledby="admissions-title"><div className={styles.container}>
        <div className={styles.admissionsBanner}><h2 id="admissions-title">Start Your Journey With Us.</h2><p>Admissions 2026–27</p><div><a href="#contact" className={styles.primaryAction}>Apply Now <ArrowUpRight size={16} /></a><a href="#admission-steps" className={styles.outlineAction}>Eligibility &amp; Dates</a></div></div>
        <ol className={styles.admissionSteps} id="admission-steps">{admissionSteps.map(([name, description], index) => <li key={name}><span>Step {index + 1}</span><h3>{name}</h3><p>{description}</p></li>)}</ol>
      </div></section>

      <section id="notices" className={styles.updatesSection} aria-label="School notices and events"><div className={`${styles.container} ${styles.updatesGrid}`}>
        <SchoolNotices notices={notices} />
        <div id="events"><div className={styles.sectionHeading}><h2>Upcoming Events</h2><a href="#contact" className={styles.textLink}>Enquire <ArrowRight size={14} /></a></div>
          {events.map(event => <article className={styles.eventCard} key={`${event.date}-${event.title}`}><div className={styles.eventDate}><span>{new Date(`${event.date}T12:00:00Z`).toLocaleString("en-US", { month: "short", timeZone: "UTC" })}</span><strong>{event.date.slice(8, 10)}</strong></div><div><h3>{event.title}</h3>{(event.time || event.location) && <p>{[event.time, event.location].filter(Boolean).join(" · ")}</p>}{event.description && <p>{event.description}</p>}{event.photo && <Image src={event.photo} alt="" width={340} height={190} className={styles.eventPhoto} />}</div></article>)}
          {!events.length && <div className={styles.eventCard}><span className={styles.eventIcon}><Leaf size={22} /></span><div><h3>More moments ahead</h3><p>Upcoming school events will appear here when the team publishes them. Contact us for the latest calendar.</p><a href="#contact" className={styles.textLink}>Ask about events <ArrowRight size={14} /></a></div></div>}
          {!data && <p className={styles.sampleCaption}>Sample events for this website preview.</p>}
        </div>
      </div></section>

      {head && <section className={styles.leadershipSection}><div className={`${styles.container} ${styles.leadershipInner}`}>
        {publicImage(head.photo) && <Image src={publicImage(head.photo)!} alt={text(head.name)} width={200} height={220} />}
        <div><h2>A message from our head</h2><blockquote>“{text(head.message)}”</blockquote><p><strong>{text(head.name)}</strong> · {text(head.role, "School leadership")}</p></div>
      </div></section>}
      {staff.length > 0 && <section id="team" className={styles.teamSection}><div className={styles.container}><h2>Meet Our Team</h2><div className={styles.peopleGrid}>{staff.map(({ data: person }, index) => <article key={`${text(person.name)}-${index}`} className={styles.personCard}>
        {publicImage(person.photo) ? <Image src={publicImage(person.photo)!} alt={text(person.name)} width={400} height={300} /> : <div className={styles.personInitial} aria-hidden="true">{text(person.name).slice(0, 1)}</div>}
        <div><h3>{text(person.name)}</h3><p className={styles.personRole}>{text(person.role)}</p>{text(person.bio) && <p>{text(person.bio)}</p>}</div>
      </article>)}</div></div></section>}

      <section className={styles.communitySection} aria-label="Parent stories and frequently asked questions"><div className={`${styles.container} ${styles.communityGrid}`}>
        <ParentTestimonials stories={stories} />
        <div id="faq"><h2>Frequently asked questions</h2><div className={styles.faqList}>{faq.map(({ data: item }, index) => <details key={`${text(item.question)}-${index}`} className={styles.faqItem} open={index === 0}>
          <summary>{text(item.question)}<ChevronDown size={16} aria-hidden="true" /></summary><p>{text(item.answer)}</p>
        </details>)}</div>{!faq.length && <p className={styles.emptyState}>Have a question? Our school team is happy to help.</p>}</div>
      </div></section>

      <section id="contact" className={styles.contactSection} aria-labelledby="contact-title"><div className={`${styles.container} ${styles.contactInner}`}>
        <div className={styles.contactCopy}><h2 id="contact-title">Contact &amp; Enquiry</h2><address className={styles.contactDetails}>{contactRows.filter(([value]) => value).map(([value, icon, href]) => <p key={icon}><img src={asset(icon!)} alt="" />{href ? <a href={href}>{value}</a> : <span>{value}</span>}</p>)}{!contactRows.some(([value]) => value) && <p>Send an enquiry and our school team will get back to you.</p>}</address>
          {address && <div className={styles.mapCard}><div><strong>Campus Location Preview</strong><p>Visitor entrance &amp; parking</p></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer" className={styles.greenAction}>Open Map <ArrowUpRight size={12} /></a></div>}
        </div>
        <div className={styles.formCard}><h3>Send Us a Message</h3><ContactForm /></div>
      </div></section>
      {!data && <p className={styles.apiError} role="status">The CMS is currently unavailable. Showing sample content for the Demo School preview.</p>}
    </main>
    <footer className={styles.footer}><div className={`${styles.container} ${styles.footerInner}`}>
      <div className={styles.footerIntro}><Brand footer name={siteName} image={profileImage} /><p>A welcoming place for curious minds, meaningful learning, and a connected school community.</p></div>
      <nav aria-label="Footer quick links"><h2>Quick Links</h2>{navigation.slice(0, 4).map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="#gallery">Gallery</a></nav>
      <nav aria-label="Footer information"><h2>Information</h2><a href="#notices">Notices</a><a href="#events">Events</a><a href="#admissions">Admissions</a><a href="#contact">Contact</a><Link href="/login">CMS admin <ArrowUpRight size={12} /></Link></nav>
      <div className={styles.footerContact}>{address && <p>{address}</p>}<h2>School Updates &amp; Contact</h2>{email && <a href={`mailto:${email}`}>{email}</a>}{phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}<UpdatesForm /></div>
    </div><div className={`${styles.container} ${styles.footerBottom}`}><p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p><div><Link href="/demo-sites">Powered by Vinyas <ArrowUpRight size={12} /></Link><a href="#home" className={styles.backToTop}>Top <ArrowUp size={12} /></a></div></div></footer>
  </div>;
}
