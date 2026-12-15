"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Heart, Mail, Search, X } from "lucide-react";
import { ContactForm } from "../demo-sites/site-contact-form";
import { formatPrice, type Product } from "./clothing-content";
import styles from "./clothing.module.css";

const navigation = [["Home", "#home"], ["Collection", "#collection"], ["About Us", "#story"], ["Studio", "#studio"], ["Updates", "#updates"], ["FAQ", "#faq"], ["Contact Us", "#contact"]];

export function ClothingExperience({ brandName, brandImage, title, introduction, heroImage, products, footwear, featured, children }: { brandName: string; brandImage: string | null; title: string; introduction: string; heroImage: string; products: Product[]; footwear: Product[]; featured: Product | null; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All pieces");
  const [expanded, setExpanded] = useState(false);
  const [selectedShoeId, setSelectedShoeId] = useState(footwear[0]?.id ?? "");
  const [size, setSize] = useState("40");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [enquiry, setEnquiry] = useState<{ product: Product | null; message: string; subject: string; sequence: number } | null>(null);
  const enquirySequence = useRef(0);
  const enquiryDialog = useRef<HTMLDialogElement>(null);
  const sizeGuide = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const collectionSearch = useRef<HTMLInputElement>(null);
  const selectedShoe = footwear.find(item => item.id === selectedShoeId) ?? footwear[0];
  const availableCategories = [...new Set(products.map(item => item.category))];
  const standardCategories = ["Tops", "Bottoms", "Layers"];
  const categories = ["All pieces", ...standardCategories.filter(item => availableCategories.includes(item)), ...availableCategories.filter(item => !standardCategories.includes(item))];
  const matching = products.filter(item => (category === "All pieces" || item.category === category) && `${item.name} ${item.summary} ${item.category}`.toLowerCase().includes(query.toLowerCase()));
  const visible = expanded ? matching : matching.slice(0, 6);

  function openEnquiry(product: Product | null, viewing = false, footwearSize = "") {
    const message = viewing ? "I'd like to book a studio viewing. Please let me know your available times." : product ? `I'm interested in ${product.name}${footwearSize ? `, EU size ${footwearSize}` : ""}. Please share availability and details.` : "";
    setEnquiry({ product, message, subject: viewing ? "Studio viewing request" : product ? `Product enquiry: ${product.name}` : "Website enquiry", sequence: ++enquirySequence.current });
    enquiryDialog.current?.showModal();
  }

  function focusCollection() {
    document.getElementById("collection")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    collectionSearch.current?.focus({ preventScroll: true });
  }

  return <>
    <div className={styles.announcement}>Thoughtfully made. Effortlessly worn.</div>
    <header className={styles.header}><div className={styles.headerInner}>
      <a href="#home" className={styles.brand} aria-label={`${brandName} home`}>{brandImage && <Image src={brandImage} alt="" width={40} height={40} unoptimized className={styles.profileImage} />}{brandName}<small>Modern everyday wear</small></a>
      <nav className={styles.desktopNav} aria-label="Main navigation">{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className={styles.headerActions}><button type="button" className={styles.headerSearch} onClick={focusCollection}><Search size={19} /><span>Search…</span></button><a href="#contact" className={styles.inquireButton}><Mail size={14} /> Inquire</a>
        <details ref={menu} className={styles.mobileMenu}><summary>Menu <ChevronDown size={16} /></summary><nav aria-label="Mobile navigation">{navigation.map(([label, href]) => <a href={href} key={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a>)}</nav></details>
      </div>
    </div></header>

    <main id="main"><section className={styles.hero} aria-labelledby="clothing-hero-title"><div className={styles.heroInner}>
      <div className={styles.heroCopy}><p className={styles.eyebrow}>The new everyday</p><h1 id="clothing-hero-title">{title || <>Wear what <br />feels like you.</>}</h1><p className={styles.heroIntro}>{introduction}</p><div className={styles.heroActions}><a href="#collection" className={styles.primaryAction}>Explore the Collection <ArrowRight size={18} /></a><a href="#story" className={styles.secondaryAction}>Read our story</a></div><p className={styles.repeatNote}><span /> Designed to be worn on repeat</p><div className={styles.heroFoot}><span>01 / 03</span><span>Made to wear</span></div></div>
      <div className={styles.heroVisual}><Image src={heroImage} alt="A considered collection of neutral garments on a wooden clothing rail" fill unoptimized priority sizes="(max-width: 760px) 100vw, 45vw" />{featured && <div className={styles.featuredPiece}><div><small>Featured piece</small><strong>{featured.name}</strong><span>{formatPrice(featured.price, featured.currency)}</span></div><button type="button" onClick={() => openEnquiry(featured)}>Explore the piece</button></div>}</div>
    </div></section>

    <section id="collection" className={styles.collection} aria-labelledby="collection-title"><div className={styles.container}>
      <div className={styles.collectionHeading}><div><p className={styles.eyebrow}>The new collections</p><h2 id="collection-title">Pieces with purpose.</h2></div><label className={styles.collectionSearch}><Search size={18} /><span className={styles.srOnly}>Search the collection</span><input ref={collectionSearch} type="search" value={query} onChange={event => { setQuery(event.target.value); setExpanded(false); }} placeholder="Find your everyday…" /></label></div>
      <div className={styles.collectionToolbar}><div className={styles.filters} role="group" aria-label="Filter collection">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setExpanded(false); }}>{item}</button>)}</div><button type="button" className={styles.showAll} onClick={() => { setCategory("All pieces"); setQuery(""); setExpanded(true); }}>Show all pieces <ArrowRight size={14} /></button></div>
      <p className={styles.srOnly} role="status">{matching.length} {matching.length === 1 ? "piece" : "pieces"} found</p>
      <div className={styles.productGrid}>{visible.map(product => <article className={styles.productCard} key={product.id}>
        <div className={styles.productVisual}><button type="button" className={styles.productPhoto} onClick={() => openEnquiry(product)} aria-label={`Explore ${product.name}`}>{product.image ? <Image src={product.image} alt={product.name} fill unoptimized sizes="(max-width: 540px) 100vw, (max-width: 1000px) 50vw, 33vw" /> : <span className={styles.noPhoto}>{brandName}<small>{product.name}</small></span>}</button><button type="button" className={styles.saveButton} aria-label={`Save ${product.name}`} aria-pressed={savedIds.includes(product.id)} onClick={() => setSavedIds(current => current.includes(product.id) ? current.filter(id => id !== product.id) : [...current, product.id])}><Heart size={18} fill={savedIds.includes(product.id) ? "currentColor" : "none"} /></button></div>
        <div className={styles.productInfo}><h3><button type="button" onClick={() => openEnquiry(product)}>{product.name}</button></h3><p>{product.summary}</p><strong>{formatPrice(product.price, product.currency)}</strong></div>
      </article>)}</div>
      {!visible.length && <div className={styles.emptyState}><h3>{products.length ? "No pieces found." : "The collection is taking shape."}</h3><p>{products.length ? "Try another search or explore all pieces." : "New pieces will appear here when published. Our team is happy to help with an enquiry."}</p>{products.length > 0 && <button type="button" className={styles.primaryAction} onClick={() => { setCategory("All pieces"); setQuery(""); }}>Reset filters <ArrowRight size={16} /></button>}</div>}
      {matching.length > 6 && <button type="button" className={styles.viewAll} onClick={() => setExpanded(!expanded)}>{expanded ? "View fewer pieces" : "View all pieces"}<ArrowRight size={16} /></button>}
      {savedIds.length > 0 && <p className={styles.savedNote} role="status">{savedIds.length} {savedIds.length === 1 ? "piece" : "pieces"} saved for this visit.</p>}
    </div></section>

    {selectedShoe && <section className={styles.footwear} aria-labelledby="footwear-title"><div className={`${styles.container} ${styles.footwearInner}`}>
      <div><div className={styles.footwearImage}>{selectedShoe.image ? <Image key={selectedShoe.image} src={selectedShoe.image} alt={selectedShoe.name} fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" /> : <span className={styles.noPhoto}>{brandName}<small>{selectedShoe.name}</small></span>}</div>{footwear.length > 1 && <div className={styles.thumbnails} role="group" aria-label="Choose footwear">{footwear.map(item => <button type="button" key={item.id} onClick={() => setSelectedShoeId(item.id)} aria-pressed={selectedShoe.id === item.id} aria-label={`View ${item.name}`}>{item.image && <Image src={item.image} alt="" fill unoptimized sizes="64px" />}</button>)}</div>}</div>
      <div className={styles.footwearCopy}><p className={styles.eyebrow}>Footwear · Grounded silhouettes</p><h2 id="footwear-title">{selectedShoe.name}</h2><p className={styles.footwearPrice}>{formatPrice(selectedShoe.price, selectedShoe.currency)}{selectedShoe.id === "weekend-low-top" && <span>Supple Nubuck Leather · Cognac</span>}</p><p className={styles.footwearDescription}>{selectedShoe.summary}</p><div className={styles.sizeHeading}><span>Select EU size</span><button type="button" onClick={() => sizeGuide.current?.showModal()}>Size guide</button></div><div className={styles.sizes} role="group" aria-label="Select EU size">{["40", "41", "42", "43", "44"].map(value => <button type="button" key={value} aria-pressed={size === value} onClick={() => setSize(value)}>{value}</button>)}</div><button type="button" className={styles.primaryAction} onClick={() => openEnquiry(selectedShoe, false, size)}>Inquire about this piece <ArrowRight size={16} /></button><button type="button" className={styles.studioLink} onClick={() => openEnquiry(selectedShoe, true)}>Book a studio viewing <ArrowRight size={14} /></button></div>
    </div></section>}

    {children}</main>
    <dialog ref={enquiryDialog} className={styles.enquiryDialog} aria-labelledby="piece-dialog-title" onClick={event => { if (event.target === event.currentTarget) enquiryDialog.current?.close(); }}><button type="button" className={styles.closeDialog} aria-label="Close enquiry" onClick={() => enquiryDialog.current?.close()}><X size={22} /></button>{enquiry && <><p className={styles.eyebrow}>A little more personal</p><h2 id="piece-dialog-title">{enquiry.subject === "Studio viewing request" ? "Visit our studio." : enquiry.product?.name ?? "Let's find your everyday."}</h2>{enquiry.product && <p className={styles.dialogPrice}>{formatPrice(enquiry.product.price, enquiry.product.currency)}</p>}<ContactForm key={enquiry.sequence} tenantSlug="demo-clothing-store" className={styles.contactForm} heading="Ask our team" subject={enquiry.subject} defaultMessage={enquiry.message} /></>}</dialog>
    <dialog ref={sizeGuide} className={styles.sizeDialog} aria-labelledby="size-guide-title" onClick={event => { if (event.target === event.currentTarget) sizeGuide.current?.close(); }}><button type="button" className={styles.closeDialog} aria-label="Close size guide" onClick={() => sizeGuide.current?.close()}><X size={22} /></button><p className={styles.eyebrow}>Finding your fit</p><h2 id="size-guide-title">A note on sizing.</h2><p>Choose your usual EU size from 40–44 when enquiring. Fit can vary between styles, so our team will confirm measurements and size availability before you decide.</p><p>Between sizes? Include your usual size in your message, or arrange a studio viewing to try a piece in person.</p><button type="button" className={styles.primaryAction} onClick={() => { sizeGuide.current?.close(); openEnquiry(selectedShoe ?? null, false, size); }}>Ask about my fit <ArrowRight size={16} /></button></dialog>
  </>;
}

export function StudioBooking() {
  const dialog = useRef<HTMLDialogElement>(null);
  return <><button type="button" className={styles.primaryAction} onClick={() => dialog.current?.showModal()}>Book a studio viewing <ArrowRight size={16} /></button><dialog ref={dialog} className={styles.enquiryDialog} aria-labelledby="studio-dialog-title"><button type="button" className={styles.closeDialog} aria-label="Close studio enquiry" onClick={() => dialog.current?.close()}><X size={22} /></button><p className={styles.eyebrow}>Come as you are</p><h2 id="studio-dialog-title">Visit our studio.</h2><ContactForm tenantSlug="demo-clothing-store" className={styles.contactForm} subject="Studio viewing request" defaultMessage="I'd like to arrange a studio viewing. Please let me know your available times." /></dialog></>;
}
