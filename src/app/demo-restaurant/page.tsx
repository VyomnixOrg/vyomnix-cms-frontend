import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ChevronDown, Clock, CookingPot, HeartHandshake, Leaf, MapPin, Phone, Wine } from "lucide-react";
import { RestaurantExperience, RestaurantHeader } from "./restaurant-experience";
import { SeasonalNotes } from "./restaurant-forms";
import { asset, loadRestaurant, ordered, price, publicImage, sampleChefs, sampleDishes, sampleGallery, sampleReviews, text, toDish, toGallery } from "./restaurant-content";
import styles from "./restaurant.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Saffron & Stone | Vinyas Restaurant Demo", description: "Seasonal plates, generous hospitality, and a little reason to stay longer. Explore Saffron & Stone’s kitchen, team, and dining room." };

const benefits = [
  { icon: Leaf, title: "Fresh Seasonal Ingredients", description: "Seasonal produce and herbs selected daily so every plate tastes vibrant and honest." },
  { icon: CookingPot, title: "Thoughtfully Crafted Dishes", description: "A dedicated culinary team cooking with patience, care, and respect for craft." },
  { icon: HeartHandshake, title: "Warm Hospitality", description: "Attentive, unhurried service that gives every table a genuine reason to stay longer." },
  { icon: Wine, title: "Memorable Dining Atmosphere", description: "Warm terracotta tones, soft candlelight, and natural wood designed for conversation." },
];

export default async function RestaurantDemoPage() {
  const data = await loadRestaurant();
  const sample = data === null;
  const about = data?.about[0]?.data;
  const contact = data?.contact[0]?.data;
  const profile = data?.siteProfile?.[0]?.data;
  const siteName = text(profile?.name, "Saffron & Stone");
  const profileImage = publicImage(profile?.profileImage);
  const dishes = data ? ordered(data.items).map(toDish) : sampleDishes;
  const chefs = data ? ordered(data.chefs ?? []).map(({ data: chef }) => ({ name: text(chef.name, "Our chef"), role: text(chef.role), bio: text(chef.bio), image: publicImage(chef.photo) })) : sampleChefs;
  const staff = ordered(data?.staff ?? []).map(({ data: person }) => ({ name: text(person.name), role: text(person.role), bio: text(person.bio), image: publicImage(person.photo) })).filter(person => person.name);
  const reviews = data ? ordered(data.testimonials).map(({ data: review }) => ({ name: text(review.name, "Our guest"), quote: text(review.quote), relationship: text(review.relationship) })) : sampleReviews;
  const gallery = data ? ordered(data.gallery).map(toGallery).filter(item => item !== null) : sampleGallery;
  const notices = data?.notices.items ?? [];
  const faq = ordered(data?.faq ?? []).map(({ data: item }) => ({ question: text(item.question), answer: text(item.answer) })).filter(item => item.question && item.answer);
  const email = text(profile?.email, text(contact?.email));
  const phone = text(profile?.phone, text(contact?.phone));
  const address = text(profile?.address, text(contact?.address));
  const hours = text(profile?.hours, text(contact?.hours));
  const story = text(about?.description, "Saffron & Stone is a place to come together—built around seasonal plates, generous hospitality, and a little reason to stay longer.");
  const earliestDate = new Date().toISOString().slice(0, 10);

  const visit = <><p className={styles.eyebrow}>Visit us{sample ? " · Demo info" : ""}</p><h2 id="contact-title">Make a Plan to Join Us.</h2><address className={styles.contactDetails}><div><MapPin size={19} /><div><strong>Location</strong><p>{address || (sample ? "Saffron & Stone · Kathmandu (Sample address)" : "Contact our team for directions.")}</p></div></div><div><Phone size={19} /><div><strong>Phone &amp; Email</strong>{phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}{email && <a href={`mailto:${email}`}>{email}</a>}{!phone && !email && <p>{sample ? "+977 1-4000000 · hello@saffronandstone.demo (Sample)" : "Send us a message using Get in Touch."}</p>}</div></div><div><Clock size={19} /><div><strong>Opening Hours</strong><p>{hours || (sample ? "Tue–Sun: 12:00 PM–10:30 PM · Closed Mondays (Sample hours)" : "Please ask our team for current opening hours.")}</p></div></div></address></>;

  return <div className={styles.site} id="home"><a href="#main" className={styles.skipLink}>Skip to content</a><RestaurantHeader name={siteName} image={profileImage} /><main id="main">
    <section className={`${styles.imageSection} ${styles.hero}`} aria-labelledby="restaurant-title"><Image src={publicImage(about?.photo) ?? asset("hero")} alt="A warm restaurant dining room with wooden tables and pendant lighting" fill unoptimized priority sizes="100vw" /><div className={styles.imageShade} /><div className={styles.container}><div className={styles.heroCopy}><p className={styles.eyebrow}>{siteName} · Seasonal Kitchen &amp; Table</p><h1 id="restaurant-title">{text(about?.title) || <>A Taste of Something <br />Extraordinary.</>}</h1><p>{text(about?.description, "Seasonal plates, generous hospitality, and a little reason to stay longer—crafted daily in a warm terracotta dining room.")}</p><div className={styles.heroActions}><a className={styles.primaryButton} href="#menu">Explore Our Menu</a><a className={styles.lightButton} href="#reservations">Reserve a Table</a></div></div></div></section>
    <RestaurantExperience brandName={siteName} dishes={dishes} chefs={chefs} staff={staff} reviews={reviews} gallery={gallery} sample={sample} story={story} earliestDate={earliestDate} visit={visit} address={address}>
      <section className={styles.benefitsSection} aria-labelledby="benefits-title"><div className={styles.container}><p className={styles.eyebrow}>Why dine with us</p><h2 id="benefits-title">Thoughtful Craft at Every Table.</h2><div className={styles.benefitGrid}>{benefits.map(benefit => <article key={benefit.title}><benefit.icon size={22} /><h3>{benefit.title}</h3><p>{benefit.description}</p></article>)}</div></div></section>
    </RestaurantExperience>
    <section id="updates" className={styles.updatesSection} aria-labelledby="updates-title"><div className={styles.container}>
      <p className={styles.eyebrow}>Notes from the kitchen</p><h2 id="updates-title">Fresh from {siteName}.</h2>
      {notices.length ? <div className={styles.noticeGrid}>{notices.map(notice => <article key={notice.id}>
        {publicImage(notice.imageUrl) && <Image src={publicImage(notice.imageUrl)!} alt="" width={600} height={360} unoptimized sizes="(max-width: 760px) 100vw, 33vw" className={styles.noticeImage} />}
        <time dateTime={notice.publishedAt}>{new Date(notice.publishedAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time>
        <h3>{notice.title}</h3><p>{notice.body}</p>
      </article>)}</div> : <p className={styles.emptyState}>New updates from our kitchen will appear here soon.</p>}
    </div></section>
    <section id="faq" className={styles.faqSection} aria-labelledby="faq-title"><div className={styles.container}>
      <div className={styles.faqHeading}><div><p className={styles.eyebrow}>Good to know</p><h2 id="faq-title">A Few Helpful Answers.</h2></div><p>Questions about your visit, our menu, or a special occasion? Start here, or send us a message.</p></div>
      {faq.length ? <div className={styles.faqList}>{faq.map((item, index) => <details key={`${item.question}-${index}`} className={styles.faqItem}>
        <summary><span>{item.question}</span><ChevronDown size={20} aria-hidden="true" /></summary><p>{item.answer}</p>
      </details>)}</div> : <p className={styles.emptyState}>Answers to common questions will appear here. <a href="#contact">Ask our team directly.</a></p>}
    </div></section>
  </main><footer className={styles.footer}><div className={`${styles.container} ${styles.footerGrid}`}><div><a className={styles.brand} href="#home">{profileImage && <Image src={profileImage} alt="" width={40} height={40} unoptimized className={styles.profileImage} />}{siteName}<small>Seasonal Kitchen &amp; Table</small></a><p>Seasonal plates, generous hospitality, and a little reason to stay longer.</p><SeasonalNotes /></div><nav aria-label="Footer navigation"><h2>Explore</h2><a href="#home">Home</a><a href="#story">Our Story</a><a href="#chefs">Our Chefs</a><a href="#gallery">Events &amp; Gallery</a><a href="#reviews">Reviews</a><a href="#updates">Latest Updates</a><a href="#faq">FAQ</a></nav><nav aria-label="Footer menu"><h2>Menu</h2>{dishes.slice(0, 3).map(dish => <a key={dish.id} href="#menu">{dish.name} · {price(dish)}</a>)}<a href="#reservations">Reserve a Table</a></nav><div className={styles.footerVisit}><h2>Visit &amp; Hours</h2>{address && <p>{address}</p>}{hours && <p>{hours}</p>}{phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}{email && <a href={`mailto:${email}`}>{email}</a>}{sample && <p>Kathmandu (Demo Location)<br />Tue–Sun 12:00 PM–10:30 PM (Sample)</p>}<Link href="/login">Manage with Vinyas <ArrowRight size={13} /></Link><a href="#home" className={styles.backToTop}>Top <ArrowUp size={14} /></a></div></div><div className={`${styles.container} ${styles.footerBottom}`}><p>© {new Date().getFullYear()} {siteName} · Seasonal Kitchen &amp; Table</p><div><Link href="/#showcase">A Vinyas demo</Link><Link href="/privacy">Privacy Policy</Link></div></div></footer></div>;
}
