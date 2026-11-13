import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Request Account Deletion | Vinyas",
  description: "Request deletion of your Vinyas account and associated personal data from Vyomnix.",
  alternates: { canonical: "/delete-account" },
};

const requestEmail = "info@vyomnix.com";
const requestHref = "mailto:info@vyomnix.com?subject=Vinyas%20account%20deletion%20request";

export default function DeleteAccountPage() {
  return <div className="min-h-screen bg-[#f7f9f8] text-[#102d4e]">
    <header className="border-b border-[#dce7ec] bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <Link href="/" aria-label="Vinyas home" className="inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48bff2]"><Image src="/brand/icon.svg" width={42} height={42} alt="" /><span className="flex flex-col"><strong className="text-xl leading-none tracking-tight">Vinyas</strong><span className="mt-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#668095]">CMS by Vyomnix</span></span></Link>
      <Link href="/privacy" className="inline-flex items-center gap-2 rounded-full border border-[#d5e4ea] px-4 py-2 text-sm font-semibold text-[#17395f] hover:bg-[#eef6f9]"><ArrowLeft className="size-4" /> Privacy policy</Link>
    </div></header>

    <main>
      <section className="bg-[#0b2d5c] px-5 py-16 text-white sm:px-8 sm:py-20"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#70d2ef]">Vinyas account support</p><h1 className="mt-5 max-w-4xl font-serif text-[clamp(3rem,5.7vw,5.6rem)] leading-[1.04] tracking-[-.055em]">Request account deletion</h1><p className="mt-6 max-w-2xl text-base leading-8 text-[#c6d8e9]">You can ask Vyomnix to delete your Vinyas staff account and associated personal information even if you can no longer sign in to the app.</p></div></section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"><div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
        <section aria-labelledby="send-request" className="rounded-[24px] border border-[#cfe3ec] bg-white p-7 shadow-[0_20px_55px_rgba(13,48,86,.07)] sm:p-10"><div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-[#e7f3f7] text-[#0f7aa5]"><Mail className="size-6" aria-hidden="true" /></div><h2 id="send-request" className="font-serif text-3xl tracking-[-.04em] text-[#0a2851] sm:text-4xl">Send your request</h2><p className="mt-4 max-w-xl text-[15px] leading-8 text-[#49657b]">Email <a href={`mailto:${requestEmail}`} className="font-bold text-[#0b628f] underline underline-offset-4">{requestEmail}</a> with the subject <strong className="text-[#183f60]">Vinyas account deletion request</strong>. If possible, send it from the email address used for your Vinyas account and include the name of your organization. If you cannot use that address, tell us the account email and how we can contact you to verify the request.</p><p className="mt-4 text-sm leading-7 text-[#668095]">Do not include your password or other sensitive documents in the first email. You do not need to sign in or reinstall the app to make a request.</p><a href={requestHref} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#0b2d5c] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_25px_rgba(11,45,92,.17)] transition hover:bg-[#0c4b83]">Email deletion request <ArrowUpRight className="size-4" /></a><p className="mt-4 text-xs leading-6 text-[#70889b]">If the button does not open an email app, write to {requestEmail} directly.</p></section>

        <aside className="rounded-[24px] border border-[#d8e7e9] bg-[#eaf4f5] p-7 sm:p-8"><ShieldCheck className="size-7 text-[#147c8b]" aria-hidden="true" /><h2 className="mt-6 font-serif text-2xl tracking-[-.035em] text-[#0a2851]">What happens next</h2><ol className="mt-6 space-y-6 text-sm leading-7 text-[#49657b]"><li><span className="mb-1 block text-xs font-extrabold tracking-[.15em] text-[#168cb8]">01 · VERIFY</span>We confirm that the request comes from the account holder or someone authorized to act for them. We may contact the organization that manages the account.</li><li><span className="mb-1 block text-xs font-extrabold tracking-[.15em] text-[#168cb8]">02 · REVIEW</span>We identify the account, its sign in sessions, and personal information associated with it. We will explain if any information needs to be retained for a legal or security reason.</li><li><span className="mb-1 block text-xs font-extrabold tracking-[.15em] text-[#168cb8]">03 · COMPLETE</span>We remove the account and associated personal data that can be deleted, then reply with the outcome. The account will no longer be able to sign in.</li></ol></aside>
      </div>

      <section className="mt-12 grid gap-6 border-t border-[#dce7ec] pt-10 md:grid-cols-2"><div className="rounded-2xl border border-[#dce7ec] bg-white p-7"><h2 className="font-serif text-2xl text-[#0a2851]">What is included?</h2><p className="mt-3 text-sm leading-7 text-[#49657b]">The request covers your Vinyas staff profile, authentication sessions, and personal information linked to that account. We also review account attribution and uploads for personal data. We may need to work with your organization to handle content it publishes or enquiries it received through its website.</p></div><div className="rounded-2xl border border-[#dce7ec] bg-white p-7"><h2 className="font-serif text-2xl text-[#0a2851]">Need a different deletion?</h2><p className="mt-3 text-sm leading-7 text-[#49657b]">If you submitted a message through an organization&apos;s website and want that message deleted, email us with the website name and enough detail to identify your enquiry. We will work with the organization that received it. You can also contact that organization directly.</p></div></section>

      <p className="mt-10 text-sm leading-7 text-[#668095]">For more on what Vinyas stores and how information is handled, read the <Link href="/privacy" className="font-bold text-[#0b628f] underline underline-offset-4 hover:text-[#084a70]">Vinyas privacy policy</Link>.</p>
      </div>
    </main>

    <footer className="border-t border-[#dce7ec] bg-white px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-[#668095]"><p>© 2026 Vinyas · A CMS by Vyomnix.</p><nav aria-label="Footer links" className="flex flex-wrap gap-5"><Link href="/" className="font-semibold text-[#1b4c70] hover:underline">Vinyas home</Link><Link href="/privacy" className="font-semibold text-[#1b4c70] hover:underline">Privacy policy</Link><a href={requestHref} className="font-semibold text-[#1b4c70] hover:underline">Email Vyomnix</a></nav></div></footer>
  </div>;
}
