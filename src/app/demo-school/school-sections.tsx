"use client";
/* eslint-disable @next/next/no-img-element -- The exported SVG icon retains its original intrinsic dimensions. */

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Search, X } from "lucide-react";
import { asset, type GalleryPhoto, type ParentStory, type SchoolNotice } from "./school-content";
import styles from "./demo-school.module.css";

export function SchoolGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = ["All", ...new Set(photos.map(photo => photo.category))];
  const visible = category === "All" ? photos : photos.filter(photo => photo.category === category);

  function openPhoto(photo: GalleryPhoto) {
    setSelected(photo);
    dialog.current?.showModal();
  }

  return <>
    <div className={styles.galleryHeading}>
      <h2>More Than Just Studies.</h2>
      <div className={styles.filters} role="group" aria-label="Filter school gallery">
        {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
    </div>
    {photos.length ? <div className={styles.galleryGrid} aria-live="polite">
      {visible.map((photo, index) => <button type="button" className={styles.galleryCard} key={`${photo.image}-${index}`} onClick={() => openPhoto(photo)} aria-label={`View ${photo.title}`}>
        <Image src={photo.image} alt={photo.title} fill unoptimized={photo.image.startsWith('/demo-school/')} sizes={index < 2 && category === "All" ? "(max-width: 640px) 100vw, (max-width: 1440px) 55vw, 800px" : "(max-width: 640px) 100vw, (max-width: 1440px) 33vw, 450px"} />
        <span>{photo.title}<img src={asset("1faf3791076573f1.svg")} alt="" /></span>
      </button>)}
    </div> : <p className={styles.emptyState}>School photos will appear here when published.</p>}
    <dialog ref={dialog} className={styles.lightbox} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} aria-label={selected?.title ?? "School photo"}>
      <button className={styles.closeLightbox} type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X size={22} /></button>
      {selected && <figure><div className={styles.lightboxImage}><Image src={selected.image} alt={selected.title} fill unoptimized={selected.image.startsWith('/demo-school/')} sizes="90vw" /></div><figcaption><strong>{selected.title}</strong>{selected.caption && <p>{selected.caption}</p>}</figcaption></figure>}
    </dialog>
  </>;
}

function noticeCategory(notice: SchoolNotice) {
  return /admission|prospectus|enrol/i.test(notice.title) ? "Admissions" : /term|class|science|exam|academic|timetable|conference/i.test(notice.title) ? "Academic" : "General";
}

export function SchoolNotices({ notices }: { notices: SchoolNotice[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const categories = ["All", ...new Set(notices.map(noticeCategory))];
  const filtered = notices.filter(notice => (category === "All" || noticeCategory(notice) === category) && `${notice.title} ${notice.body}`.toLowerCase().includes(query.toLowerCase()));
  const visible = showAll ? filtered : filtered.slice(0, 3);

  return <div>
    <div className={styles.noticeHeading}><h2>Latest Notices</h2><div className={styles.filters} role="group" aria-label="Filter notices">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setShowAll(false); }}>{item}</button>)}</div></div>
    <label className={styles.noticeSearch}><Search size={18} aria-hidden="true" /><span className={styles.srOnly}>Search notices</span><input type="search" placeholder="Search notices…" value={query} onChange={event => { setQuery(event.target.value); setShowAll(false); }} /></label>
    <div className={styles.noticeList} aria-live="polite">
      {visible.map(notice => <details className={styles.noticeItem} key={notice.id}>
        <summary><span><time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</time><strong>{notice.title}</strong></span><ChevronDown size={16} aria-hidden="true" /></summary>
        <div className={styles.noticeBody}>{notice.imageUrl && <Image src={notice.imageUrl} alt="" width={600} height={300} sizes="(max-width: 800px) 100vw, 50vw" />}<p>{notice.body}</p></div>
      </details>)}
      {!visible.length && <p className={styles.emptyState}>{notices.length ? "No notices match your search." : "There are no published notices at the moment."}</p>}
    </div>
    {filtered.length > 3 && <button type="button" className={styles.textLink} onClick={() => setShowAll(!showAll)}>{showAll ? "Show fewer notices" : "View All Notices"} <ArrowRight size={14} /></button>}
  </div>;
}

export function ParentTestimonials({ stories }: { stories: ParentStory[] }) {
  const [index, setIndex] = useState(0);
  const story = stories[index % Math.max(stories.length, 1)];
  return <div>
    <div className={styles.testimonialHeading}><h2>What Parents Say</h2><div className={styles.carouselControls}>
      <button type="button" aria-label="Previous testimonial" disabled={stories.length < 2} onClick={() => setIndex((index - 1 + stories.length) % stories.length)}><ArrowLeft size={16} /></button>
      <button type="button" aria-label="Next testimonial" disabled={stories.length < 2} onClick={() => setIndex((index + 1) % stories.length)}><ArrowRight size={16} /></button>
    </div></div>
    {story ? <figure className={styles.storyCard} aria-live="polite" aria-atomic="true"><span className={styles.quoteMark} aria-hidden="true">❞</span><blockquote>“{story.quote}”</blockquote><figcaption><span className={styles.storyAvatar}>{story.photo ? <Image src={story.photo} alt="" width={40} height={40} /> : story.name.slice(0, 1)}</span><span><strong>{story.name}</strong><span>{story.relationship}</span></span></figcaption></figure> : <p className={styles.emptyState}>Stories from our community will appear here.</p>}
  </div>;
}

export function MobileSchoolNavigation({ links }: { links: readonly (readonly [string, string])[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  return <details ref={menu} className={styles.mobileMenu}><summary>Menu <ChevronDown size={16} /></summary><nav aria-label="Mobile navigation">{links.map(([label, href]) => <a href={href} key={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a>)}</nav></details>;
}
