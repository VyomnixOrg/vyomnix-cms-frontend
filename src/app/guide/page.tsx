import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenText, CheckCircle2, CircleHelp, Clock3, FilePenLine, Image as ImageIcon, Inbox, Layers3, Megaphone, MonitorUp, RotateCcw, Smartphone } from "lucide-react";
import { MobileMenu } from "../mobile-menu";
import home from "../home.module.css";
import styles from "./guide.module.css";

export const metadata: Metadata = {
  title: "Client Guide | Vinyas",
  description: "Learn how to edit, publish, and manage your website in Vinyas.",
  alternates: { canonical: "/guide" },
};

const navigation = [
  { href: "/#platform", label: "The platform" },
  { href: "/#workflow", label: "How it works" },
  { href: "/#showcase", label: "Live websites" },
  { href: "/guide", label: "Guide" },
];

const contents = [
  { href: "#start", label: "Get started" },
  { href: "#content", label: "Edit website content" },
  { href: "#publish", label: "Drafts and publishing" },
  { href: "#images", label: "Images and media" },
  { href: "#notices", label: "Notices" },
  { href: "#messages", label: "Contact messages" },
  { href: "#history", label: "Changes and history" },
  { href: "#help", label: "Common questions" },
] as const;

function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" aria-label="Vinyas home" className={home.brand}><Image src="/brand/icon.svg" width={44} height={44} alt="" className={home.brandIcon} /><span><strong className={light ? home.brandNameLight : home.brandName}>Vinyas</strong><small className={light ? home.brandCaptionLight : home.brandCaption}>CMS BY VYOMNIX</small></span></Link>;
}

function Section({ id, number, eyebrow, title, intro, icon: Icon, children }: { id: string; number: string; eyebrow: string; title: string; intro: string; icon: typeof Layers3; children: ReactNode }) {
  return <section id={id} className={styles.section}><div className={styles.sectionHeading}><div className={styles.sectionIcon}><Icon size={23} strokeWidth={1.7} /></div><div><p className={styles.sectionEyebrow}>{number} / {eyebrow}</p><h2>{title}</h2><p className={styles.sectionIntro}>{intro}</p></div></div>{children}</section>;
}

function Steps({ items }: { items: ReactNode[] }) {
  return <ol className={styles.steps}>{items.map((item, index) => <li key={index}><span>{String(index + 1).padStart(2, "0")}</span><div>{item}</div></li>)}</ol>;
}

function Tip({ children }: { children: ReactNode }) {
  return <div className={styles.tip}><CheckCircle2 size={19} /><p>{children}</p></div>;
}

export default function GuidePage() {
  return <div id="top" className={home.page}>
    <header className={home.header}><div className={home.headerInner}><Brand /><nav className={home.desktopNav} aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><div className={home.headerActions}><Link href="/login" className={home.signIn}>Sign in</Link><Link href="/login" className={home.headerCta}>Open workspace <ArrowUpRight size={17} /></Link></div><MobileMenu navigation={navigation} /></div></header>

    <main className={styles.main}>
      <section className={styles.hero}><div className={styles.container}><div className={styles.heroCopy}><p className={styles.kicker}><BookOpenText size={17} /> VINYAS CLIENT GUIDE</p><h1>A clear path from <em>edit</em> to <em>live.</em></h1><p>Everything you need to keep your website up to date. Follow the steps below to edit a page, publish a notice, manage images, and respond to messages.</p><div className={styles.heroActions}><a href="#start" className={styles.primaryButton}>Start the guide <ArrowRight size={18} /></a><Link href="/login" className={styles.secondaryButton}>Open your workspace <ArrowUpRight size={18} /></Link></div></div><div className={styles.heroGraphic} aria-hidden="true"><div className={styles.graphicTop}><span>YOUR WEBSITE</span><span className={styles.graphicStatus}><span /> LIVE</span></div><div className={styles.graphicTitle}>A place for every story.</div><div className={styles.graphicLine} /><div className={styles.graphicLineShort} /><div className={styles.graphicImage}><Image src="/demo-images/school-classroom.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 340px" /></div><div className={styles.graphicPublish}><CheckCircle2 size={17} /> Published successfully</div></div></div></section>

      <div className={styles.container}><div className={styles.quickPath}><span>THE EVERYDAY FLOW</span><div><span><FilePenLine size={17} /> Edit</span><ArrowRight size={17} /><span><Clock3 size={17} /> Save draft</span><ArrowRight size={17} /><span><MonitorUp size={17} /> Publish</span><ArrowRight size={17} /><span><CheckCircle2 size={17} /> Check website</span></div></div>

        <div className={styles.guideLayout}><aside className={styles.sidebar}><div className={styles.sidebarInner}><p>IN THIS GUIDE</p><nav aria-label="Guide sections">{contents.map(item => <a key={item.href} href={item.href}>{item.label}<ArrowUpRight size={14} /></a>)}</nav><div className={styles.sidebarHelp}><CircleHelp size={20} /><strong>Need a hand?</strong><span>Email us with your workspace name and the page you are editing.</span><a href="mailto:info@vyomnix.com?subject=Vinyas%20client%20guide%20help">Contact support <ArrowUpRight size={14} /></a></div></div></aside>

          <div className={styles.article}>
            <Section id="start" number="01" eyebrow="GET STARTED" title="Find your way around" intro="Sign in with the workspace account provided for your organization. Each workspace manages its own website content." icon={Layers3}>
              <Steps items={[<>Open the <Link href="/login">Vinyas sign-in page</Link> and enter your assigned email and password.</>, <>Use <strong>Overview</strong> for a quick snapshot. Choose a section under <strong>Content Models</strong> to edit a page or list of items.</>, <>Use <strong>View website</strong> in the top bar to open your live site in a new tab.</>]} />
              <Tip>If you manage a demo site, its website preview is also available from the <Link href="/#showcase">live website demos</Link> on the Vinyas home page.</Tip>
            </Section>

            <Section id="content" number="02" eyebrow="WEBSITE CONTENT" title="Edit a page or add an item" intro="Your website is organized into sections such as About us, staff, products, menus, or testimonials. The available sections depend on your website." icon={FilePenLine}>
              <Steps items={[<>Open <Link href="/content">Content Models</Link> and choose the section you want to change.</>, <>Select an existing entry to edit it, or choose <strong>+ Add entry</strong> for a new item. Some sections contain one page; others contain a list of entries.</>, <>Fill in the fields. Fields marked with an asterisk are required. For a new list item, check its <strong>URL name</strong> before saving.</>, <>Choose <strong>Save draft</strong> to keep working, or <strong>Save &amp; publish</strong> when it is ready for visitors.</>]} />
              <Tip>Use <strong>Site profile</strong> to update the public name, logo, location, phone number, email, and opening hours in one place. Publish it to update the supported website header, contact section, and footer. A new content model creates a place to store content; it does not automatically add a new section to a custom website.</Tip>
            </Section>

            <Section id="publish" number="03" eyebrow="PUBLISH WITH CONFIDENCE" title="Know what visitors can see" intro="Draft and published versions are separate, so you can prepare changes without changing the live website." icon={MonitorUp}>
              <div className={styles.stateGrid}><div><span className={styles.draftPill}>DRAFT</span><h3>Save draft</h3><p>Keeps your edits in the workspace. Visitors continue to see the current published version, if there is one.</p></div><div><span className={styles.livePill}>PUBLISHED</span><h3>Save &amp; publish</h3><p>Makes the latest entry available to the website and public content API. Refresh your website to check it.</p></div></div>
              <p className={styles.bodyCopy}>To remove an entry from your public site, open it and choose <strong>Unpublish</strong>. The entry stays in your workspace as a draft. The website will only show a section where its design supports it.</p>
            </Section>

            <Section id="images" number="04" eyebrow="MEDIA" title="Add or replace images" intro="Image fields let you upload a new photo or choose one already in your media library." icon={ImageIcon}>
              <Steps items={[<>Open the entry or <Link href="/notices">notice</Link> you are editing and find its image field.</>, <>Upload a file or choose an existing image. Wait for the upload to finish and check the preview.</>, <>Save the draft or publish the content. The new image appears on the live site after publishing.</>]} />
              <Tip>Use clear, relevant photos. JPEG, PNG, WebP, GIF, and AVIF files are supported up to 10 MB each.</Tip>
            </Section>

            <Section id="notices" number="05" eyebrow="ANNOUNCEMENTS" title="Publish a notice" intro="Use Notices for timely updates such as events, closures, offers, or important announcements." icon={Megaphone}>
              <Steps items={[<>Open <Link href="/notices">Notices</Link> and choose <strong>New notice</strong>.</>, <>Write a title and body. Add an optional image if it helps explain the announcement.</>, <>Choose <strong>Save draft</strong> to prepare it, or <strong>Publish</strong> to make it live.</>, <>Open a published notice to edit or unpublish it later.</>]} />
              <Tip>Notices appear on websites or apps that have been designed to display them. The Vinyas demo websites include notice areas.</Tip>
            </Section>

            <Section id="messages" number="06" eyebrow="YOUR INBOX" title="Follow up on contact messages" intro="Messages submitted through your website contact form arrive in your workspace inbox." icon={Inbox}>
              <Steps items={[<>Open the <Link href="/inbox">Contact inbox</Link>. Search or filter by <strong>New</strong>, <strong>Read</strong>, or <strong>Resolved</strong>.</>, <>Choose a message to see the sender&apos;s details and what they wrote.</>, <>Update its status and add a <strong>Private follow-up note</strong>, then choose <strong>Save changes</strong>.</>]} />
              <Tip>The note is for your team; it is not a reply to the visitor. Use the email or phone link in the message to contact them directly.</Tip>
            </Section>

            <Section id="history" number="07" eyebrow="CHANGES & HISTORY" title="Correct or restore an update" intro="You can revise published content and return to an earlier published version when needed." icon={RotateCcw}>
              <Steps items={[<>Open the entry or notice and make your correction. Saving a draft keeps the currently published version live.</>, <>To go back, find <strong>Published history</strong> and choose <strong>Restore draft</strong> for an entry, or <strong>Restore</strong> for a notice.</>, <>Review the restored draft, then publish it to update the website.</>]} />
              <Tip>If Vinyas reports that someone else changed an entry, use <strong>Reload latest</strong>, review the newer version, and reapply your changes.</Tip>
            </Section>

            <Section id="help" number="08" eyebrow="COMMON QUESTIONS" title="When something does not look right" intro="A few quick checks solve most publishing questions." icon={CircleHelp}>
              <div className={styles.faq}><details><summary>Why is my change not on the website?</summary><p>Check that you chose <strong>Save &amp; publish</strong> for an entry or <strong>Publish</strong> for a notice. Confirm you are viewing the correct website and refresh it. Your site also needs to use the section you edited.</p></details><details><summary>Why can I see an image in Vinyas but not on the site?</summary><p>Wait for the upload to finish, make sure the image is still selected in the field, then save and publish the entry or notice. Refresh the live page afterward.</p></details><details><summary>Why is an About us section missing?</summary><p>The website must read the correct content model. Built-in demo sites use specific model API IDs, including <code>about-us</code>. Check the section checklist under Content Models, or ask the Vinyas team about a custom website.</p></details><details><summary>Can I use Vinyas on my phone?</summary><p>Yes. The Vinyas staff app uses your workspace account for content, notices, and inbox access. You can also use the web admin in a mobile browser.</p></details></div>
              <div className={styles.helpCallout}><div><Smartphone size={22} /><h3>Still need help?</h3><p>Tell us your workspace name, the page you were editing, and what happened. Please do not send passwords.</p></div><a href="mailto:info@vyomnix.com?subject=Vinyas%20client%20guide%20help">Email Vinyas support <ArrowUpRight size={17} /></a></div>
            </Section>
          </div>
        </div>
      </div>
    </main>

    <footer className={home.footer}><div className={home.container}><div className={home.footerMain}><div className={home.footerBrand}><Brand light /><p>Distinctive websites, thoughtfully managed. Vinyas keeps your content, images, notices, and messages together.</p></div><div className={home.footerColumn}><h2>Explore</h2><Link href="/">Vinyas home</Link><Link href="/#platform">The platform</Link><Link href="/#showcase">Live websites</Link></div><div className={home.footerColumn}><h2>Resources</h2><Link href="/guide">Client guide</Link><Link href="/login">Admin sign in</Link><Link href="/privacy">Privacy policy</Link><Link href="/delete-account">Request account deletion</Link></div><div className={home.footerColumn}><h2>Get in touch</h2><a href="mailto:info@vyomnix.com">info@vyomnix.com</a><span>Crafted by Vyomnix</span></div></div><div className={home.footerBottom}><span>© {new Date().getUTCFullYear()} Vinyas. A CMS by Vyomnix.</span><a href="#top">Back to top ↑</a></div></div></footer>
  </div>;
}
