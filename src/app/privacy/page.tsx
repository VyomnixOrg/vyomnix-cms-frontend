import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, LockKeyhole, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Vinyas",
  description: "How Vyomnix handles information in the Vinyas CMS website and mobile app.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { id: "scope", label: "Who this covers" },
  { id: "information", label: "Information we handle" },
  { id: "use", label: "How we use it" },
  { id: "sharing", label: "Who can see it" },
  { id: "security", label: "Storage and security" },
  { id: "retention", label: "Retention and deletion" },
  { id: "choices", label: "Your choices" },
  { id: "children", label: "Children and other sites" },
  { id: "contact", label: "Contact and changes" },
];

function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-28 border-t border-[#dce7ec] py-10 sm:py-12">
    <div className="mb-5 flex items-baseline gap-4"><span className="text-xs font-bold tracking-[.18em] text-[#168cb8]">{number}</span><h2 className="font-serif text-3xl tracking-[-.04em] text-[#0a2851] sm:text-4xl">{title}</h2></div>
    <div className="space-y-5 text-[15px] leading-8 text-[#49657b]">{children}</div>
  </section>;
}

export default function PrivacyPage() {
  return <div className="min-h-screen bg-[#f7f9f8] text-[#102d4e]">
    <header className="border-b border-[#dce7ec] bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <Link href="/" className="inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48bff2]" aria-label="Vinyas home"><Image src="/brand/icon.svg" width={42} height={42} alt="" /><span className="flex flex-col"><strong className="text-xl leading-none tracking-tight">Vinyas</strong><span className="mt-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#668095]">CMS by Vyomnix</span></span></Link>
      <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-[#d5e4ea] bg-white px-4 py-2 text-sm font-semibold text-[#17395f] transition hover:bg-[#eef6f9]"><ArrowLeft className="size-4" /> Back to Vinyas</Link>
    </div></header>

    <main>
      <div className="bg-[#0b2d5c] px-5 py-16 text-white sm:px-8 sm:py-20"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#70d2ef]">Vinyas · Trust and transparency</p><h1 className="mt-5 max-w-3xl font-serif text-[clamp(3.2rem,6vw,5.8rem)] leading-[1.02] tracking-[-.055em]">Privacy policy</h1><p className="mt-6 max-w-2xl text-base leading-8 text-[#c6d8e9]">A clear account of the information Vinyas needs to run your website workspace, how it is used, and how to contact us about it.</p><p className="mt-8 text-sm font-medium text-[#9fbad2]">Last updated 13 November 2026</p></div></div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <aside className="lg:sticky lg:top-8 lg:h-fit"><div className="rounded-2xl border border-[#dce7ec] bg-white p-5 shadow-[0_12px_30px_rgba(13,48,86,.04)]"><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#168cb8]">On this page</p><nav aria-label="Privacy policy sections" className="flex flex-col gap-2">{sections.map(item => <a key={item.id} href={`#${item.id}`} className="rounded-md px-2 py-1 text-sm text-[#41617a] hover:bg-[#edf5f8] hover:text-[#0a4772]">{item.label}</a>)}</nav></div></aside>
        <div className="min-w-0"><div className="rounded-2xl border border-[#cfe3ec] bg-[#eaf4f8] p-6 text-sm leading-7 text-[#294d68] sm:p-8"><LockKeyhole className="mb-3 size-6 text-[#13759e]" aria-hidden="true" /><p><strong className="text-[#0a2851]">About this policy.</strong> Vinyas is a content management system by Vyomnix. This policy applies to the Vinyas staff mobile app, Vinyas web admin, and the Vinyas website. An organization using Vinyas may also publish its own website and privacy information for its visitors.</p></div>
          <Link href="/delete-account" className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b9d8e4] bg-white px-5 py-3 text-sm font-bold text-[#0b628f] shadow-[0_6px_20px_rgba(13,48,86,.05)] hover:bg-[#edf7fa]">Request account deletion <ArrowUpRight className="size-4" /></Link>

          <Section id="scope" number="01" title="Who this covers"><p>Vyomnix operates Vinyas for organizations that manage website content. Staff accounts are created for an organization by its administrator; the mobile app does not offer public self registration. The organization chooses the content it adds and publishes, and its authorized administrators can see messages sent through that organization&apos;s website.</p></Section>

          <Section id="information" number="02" title="Information we handle"><p>Depending on how you use Vinyas, we handle these kinds of information:</p><ul className="list-disc space-y-3 pl-5 marker:text-[#168cb8]"><li><strong className="text-[#183f60]">Account details:</strong> staff name, email address, password submitted at sign in, account role, and authentication sessions. Passwords are stored as hashes, not readable passwords.</li><li><strong className="text-[#183f60]">Website content:</strong> text, staff profiles, testimonials, notices, contact details, drafts, published revisions, and images that staff choose to upload. Published material can be seen by visitors to the organization&apos;s website.</li><li><strong className="text-[#183f60]">Contact enquiries:</strong> a visitor&apos;s name, email address or phone number, subject, message, and the status or private notes added by the organization&apos;s staff.</li><li><strong className="text-[#183f60]">Technical information:</strong> information needed to deliver and protect the service, such as request times, IP addresses, request identifiers, and error details. The mobile app may keep read only copies of content and notices on the device for offline viewing.</li></ul><p>The app accesses photos or the camera only when a staff member chooses an image to upload. The app&apos;s Home screen also loads the organization&apos;s public website in a WebView, which sends normal website requests to that site.</p></Section>

          <Section id="use" number="03" title="How we use it"><p>We use this information to sign staff in, manage sessions, keep each organization&apos;s workspace separate, save and publish website content, store selected images, display notices, deliver contact enquiries to the right organization, and maintain the security and reliability of Vinyas. We do not use Vinyas account information to sell targeted advertising.</p><p>The web admin uses an authentication cookie. The mobile app keeps its refresh token in protected device storage and its access token in memory; it clears its local content cache when a staff member signs out.</p></Section>

          <Section id="sharing" number="04" title="Who can see it"><p>Authorized administrators for an organization can access that organization&apos;s content and contact enquiries. Published content and images are available to the public through the organization&apos;s website. Vyomnix personnel and service providers involved in hosting, storage, and support may access information as needed to operate or protect Vinyas. We may also disclose information when required by law or to respond to a valid legal request.</p><p>Websites opened from the app, including websites designed for an organization, can have their own links, embedded services, and privacy practices. Review the relevant website&apos;s information before submitting personal details there.</p></Section>

          <Section id="security" number="05" title="Storage and security"><p>Vinyas uses access controls so staff work within their assigned organization. Production app and website connections use HTTPS. Passwords are hashed, mobile refresh tokens are stored in protected device storage, and uploaded images are stored in object storage. We limit access to information to people and services that need it to operate Vinyas.</p></Section>

          <Section id="retention" number="06" title="Retention and deletion"><p>We keep account details, content, images, and enquiries while they are needed to provide the organization&apos;s Vinyas workspace, unless they are deleted sooner or a longer period is required by law. Authorized staff can delete individual contact enquiries and manage published content. Mobile sign out removes the app&apos;s local content cache and stored sign in token. Mobile sessions expire after seven days unless renewed through use of the app.</p><p>To request access, correction, or deletion of personal information, email us using the address below. We may need to verify your identity and coordinate with the organization that controls the website content or enquiry. We will explain if a legal or security obligation requires us to keep specific information.</p></Section>

          <Section id="choices" number="07" title="Your choices"><p>Staff can choose what content to save, publish, or remove and whether to upload a photo. You can sign out of the app at any time. Visitors to an organization&apos;s website can contact that organization about an enquiry they submitted. For questions or requests involving your Vinyas account or information held by Vyomnix, contact us directly.</p></Section>

          <Section id="children" number="08" title="Children and other sites"><p>The Vinyas staff app is designed for authorized staff, not for children to create accounts. Organizations, including schools, are responsible for deciding what information they publish and for obtaining any permissions needed for photos or information about children. Their public websites may have separate privacy terms for visitors.</p></Section>

          <Section id="contact" number="09" title="Contact and changes"><p>For privacy questions, access or deletion requests, or concerns about this policy, contact Vyomnix at <a href="mailto:info@vyomnix.com?subject=Vinyas%20privacy%20request" className="font-semibold text-[#0b628f] underline underline-offset-4 hover:text-[#084a70]">info@vyomnix.com</a>. Please mention Vinyas and, if relevant, the organization whose website or account is involved.</p><p>If our practices change, we will update this page and its last updated date. Material changes may also be communicated through the service when appropriate.</p><a href="mailto:info@vyomnix.com?subject=Vinyas%20privacy%20request" className="mt-4 inline-flex items-center gap-3 rounded-full bg-[#0b2d5c] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0c4b83]"><Mail className="size-4" /> Email Vyomnix <ArrowUpRight className="size-4" /></a></Section>
        </div>
      </div>
    </main>
    <footer className="border-t border-[#dce7ec] bg-white px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-[#668095]"><p>© 2026 Vinyas · A CMS by Vyomnix.</p><div className="flex flex-wrap gap-5"><Link href="/" className="font-semibold text-[#1b4c70] hover:underline">Vinyas home</Link><Link href="/login" className="font-semibold text-[#1b4c70] hover:underline">Staff sign in</Link><a href="mailto:info@vyomnix.com?subject=Vinyas%20privacy%20request" className="font-semibold text-[#1b4c70] hover:underline">Privacy contact</a></div></div></footer>
  </div>;
}
