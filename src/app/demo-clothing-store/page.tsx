import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../demo-sites/site-contact-form";
import { ClothingExperience, StudioBooking } from "./clothing-experience";
import { asset, loadClothing, ordered, publicImage, sampleFeatured, sampleFootwear, sampleProducts, text, toProduct } from "./clothing-content";
import styles from "./clothing.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "THREAD / FORM | Vinyas Clothing Demo", description: "Thoughtfully made. Effortlessly worn. Explore considered everyday pieces, footwear, and studio viewings at THREAD / FORM." };

export default async function ClothingStoreDemoPage() {
  const data = await loadClothing();
  const about = data?.about[0]?.data;
  const contact = data?.contact[0]?.data;
  const profile = data?.siteProfile?.[0]?.data;
  const siteName = text(profile?.name, "THREAD / FORM");
  const profileImage = publicImage(profile?.profileImage);
  const products = data ? ordered(data.items).map(toProduct) : sampleProducts;
  const footwear = data ? products.filter(item => /footwear|shoe|sneaker|loafer|heel/i.test(`${item.category} ${item.name}`)) : sampleFootwear;
  const featured = data ? products[0] ?? null : sampleFeatured;
  const testimonials = ordered(data?.testimonials ?? []);
  const gallery = ordered(data?.gallery ?? []).filter(item => publicImage(item.data.image));
  const notices = data?.notices.items ?? [];
  const faq = ordered(data?.faq ?? []).map(({ data: item }) => ({ question: text(item.question), answer: text(item.answer) })).filter(item => item.question && item.answer);
  const email = text(profile?.email, text(contact?.email));
  const phone = text(profile?.phone, text(contact?.phone));
  const address = text(profile?.address, text(contact?.address));
  const hours = text(profile?.hours, text(contact?.hours));

  return <div className={styles.site} id="home"><a className={styles.skipLink} href="#main">Skip to content</a>
    <ClothingExperience brandName={siteName} brandImage={profileImage} title={text(about?.title)} introduction={text(about?.description, "Clothes for the in-between moments. Thoughtful silhouettes, tactile fabrics, and pieces that make getting dressed feel effortless.")} heroImage={publicImage(about?.photo) ?? asset("hero")} products={products} footwear={footwear} featured={featured}>
      <section id="story" className={styles.story} aria-labelledby="story-title"><div className={`${styles.container} ${styles.storyInner}`}><div className={styles.storyImage}><Image src={asset("studio")} alt="A light-filled clothing rail with considered everyday pieces" fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" /></div><div className={styles.storyCopy}><p className={styles.eyebrow}>A little more intentional</p><h2 id="story-title">Less, but <br />better.</h2><p>{text(about?.description, "THREAD / FORM began with a simple thought: getting dressed should feel easy. We create versatile everyday pieces with thoughtful shapes, comfortable fabrics, and details that feel considered without trying too hard.")}</p><p>Our approach is simple — fewer pieces, more possibilities. Clothing that moves with you, fits into your life, and earns its place in your wardrobe.</p><a href="#collection" className={styles.storyAction}>Find your everyday <ArrowRight size={18} /></a></div></div></section>
      {gallery.length > 0 && <section className={styles.gallery} aria-labelledby="gallery-title"><div className={styles.container}><p className={styles.eyebrow}>From our world</p><h2 id="gallery-title">A closer look.</h2><div className={styles.galleryGrid}>{gallery.map(({ data: item }, index) => <figure key={index}><div><Image src={publicImage(item.image)!} alt={text(item.title, "Studio gallery")} fill unoptimized sizes="(max-width: 540px) 100vw, 33vw" /></div><figcaption><strong>{text(item.title)}</strong>{text(item.caption) && <p>{text(item.caption)}</p>}</figcaption></figure>)}</div></div></section>}
      {testimonials.length > 0 && <section className={styles.testimonials} aria-labelledby="testimonials-title"><div className={styles.container}><p className={styles.eyebrow}>Worn and loved</p><h2 id="testimonials-title">Everyday stories.</h2><div className={styles.testimonialGrid}>{testimonials.map(({ data: item }, index) => <figure key={index}><blockquote>“{text(item.quote)}”</blockquote><figcaption>{text(item.name)}{text(item.relationship) && <span>{text(item.relationship)}</span>}</figcaption></figure>)}</div></div></section>}
      <section id="studio" className={styles.studio} aria-labelledby="studio-title"><div className={`${styles.container} ${styles.studioInner}`}><div><p className={styles.eyebrow}>Good things take a little time</p><h2 id="studio-title">Find your fit.<br />Make yourself at home.</h2></div><div><p>Feel the fabrics. Try a different silhouette. Take a little time to discover what feels like you.</p><StudioBooking /></div></div></section>
      <section id="updates" className={styles.updates} aria-labelledby="updates-title"><div className={styles.container}>
        <p className={styles.eyebrow}>Notes from the studio</p><h2 id="updates-title">The latest, thoughtfully.</h2>
        {notices.length ? <div className={styles.noticeGrid}>{notices.map(notice => <article key={notice.id}>
          {publicImage(notice.imageUrl) && <Image src={publicImage(notice.imageUrl)!} alt="" width={600} height={360} unoptimized sizes="(max-width: 760px) 100vw, 33vw" className={styles.noticeImage} />}
          <time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time>
          <h3>{notice.title}</h3><p>{notice.body}</p>
        </article>)}</div> : <p className={styles.updatesEmpty}>New notes and announcements from our studio will appear here.</p>}
      </div></section>
      <section id="faq" className={styles.faq} aria-labelledby="faq-title"><div className={styles.container}>
        <div className={styles.faqHeading}><div><p className={styles.eyebrow}>The details matter</p><h2 id="faq-title">Questions, answered.</h2></div><p>Find answers about sizing, materials, delivery, and visiting the studio.</p></div>
        {faq.length ? <div className={styles.faqList}>{faq.map((item, index) => <details key={`${item.question}-${index}`} className={styles.faqItem}>
          <summary><span>{item.question}</span><ChevronDown size={20} aria-hidden="true" /></summary><p>{item.answer}</p>
        </details>)}</div> : <p className={styles.updatesEmpty}>Answers to common questions will appear here. <a href="#contact">Ask our team directly.</a></p>}
      </div></section>
      <section id="contact" className={styles.contact} aria-labelledby="contact-title"><div className={`${styles.container} ${styles.contactInner}`}><div><p className={styles.eyebrow}>Start a conversation</p><h2 id="contact-title">Let&apos;s find<br />your everyday.</h2><p>Ask about a piece, find your size, or arrange a studio visit. We&apos;d love to hear from you.</p><address className={styles.contactDetails}>{email && <a href={`mailto:${email}`}><Mail size={17} />{email}</a>}{phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone size={17} />{phone}</a>}{address && <span><MapPin size={17} />{address}</span>}{hours && <p>{hours}</p>}</address></div><div><ContactForm tenantSlug="demo-clothing-store" className={styles.contactForm} heading="A little more personal." /></div></div></section>
      {!data && <p className={styles.previewNote} role="status">Sample collection · The CMS is currently unavailable. Published content will appear here when connected.</p>}
    </ClothingExperience>
    <footer className={styles.footer}><div className={`${styles.container} ${styles.footerInner}`}><div><a href="#home" className={styles.brand}>{profileImage && <Image src={profileImage} alt="" width={40} height={40} unoptimized className={styles.profileImage} />}{siteName}<small>Modern everyday wear</small></a><p>Thoughtful pieces for real days,<br />wherever they take you.</p></div><nav aria-label="Footer navigation"><span className={styles.footerLabel}>Explore</span><a href="#collection">The collection</a><a href="#story">Our story</a><a href="#studio">Visit the studio</a><a href="#updates">Updates</a><a href="#faq">FAQ</a><a href="#contact">Get in touch</a></nav><div className={styles.footerContact}><span className={styles.footerLabel}>A little closer</span>{email ? <a href={`mailto:${email}`}>{email}</a> : <a href="#contact">Start a conversation <ArrowUpRight size={14} /></a>}{address && <p>{address}</p>}{phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}<Link href="/login">Manage with Vinyas <ArrowUpRight size={14} /></Link></div></div><div className={`${styles.container} ${styles.footerBottom}`}><p>© {new Date().getFullYear()} {siteName}</p><div><Link href="/#showcase">A Vinyas demo <ArrowUpRight size={12} /></Link><a href="#home">Back to top <ArrowUp size={13} /></a></div></div></footer>
  </div>;
}
