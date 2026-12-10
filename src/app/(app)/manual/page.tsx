import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenText, CircleHelp, ExternalLink, KeyRound, Layers3, Megaphone, MessageSquareText, Settings2, ShieldCheck, Smartphone, UsersRound } from "lucide-react";

const contents = [
  { id: "start", label: "Start here" },
  { id: "website", label: "Your website" },
  { id: "models", label: "Content models" },
  { id: "entries", label: "Entries & publishing" },
  { id: "media", label: "Images & media" },
  { id: "notices", label: "Notices" },
  { id: "inbox", label: "Contact inbox" },
  { id: "integrations", label: "API keys & code" },
  { id: "mobile", label: "Staff mobile app" },
  { id: "platform", label: "Platform administration" },
  { id: "help", label: "Troubleshooting" },
] as const;

function Section({ id, number, title, description, children }: { id: string; number: string; title: string; description: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-8 rounded-2xl border border-[#dce5f1] bg-white p-6 shadow-[0_8px_24px_rgba(16,47,113,.035)] sm:p-8">
    <div className="flex items-start gap-4"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf2ff] text-xs font-bold text-[#2255a0]">{number}</span><div><h2 className="text-xl font-bold tracking-tight text-[#172b4d] sm:text-2xl">{title}</h2><p className="mt-1 text-sm leading-6 text-[#61728e]">{description}</p></div></div>
    <div className="mt-6 space-y-5 text-sm leading-7 text-[#405574]">{children}</div>
  </section>;
}
function Steps({ children }: { children: ReactNode }) { return <ol className="list-decimal space-y-2 pl-5 marker:font-bold marker:text-[#245eb3]">{children}</ol>; }
function Note({ children }: { children: ReactNode }) { return <div className="rounded-xl border border-[#c9daf4] bg-[#f2f7ff] px-4 py-3 text-[#31517f]">{children}</div>; }
const inline = "rounded bg-[#eff4fb] px-1.5 py-0.5 font-mono text-[.85em] text-[#173b77]";
const link = "font-semibold text-[#1d56a4] underline decoration-[#a9c4ed] underline-offset-4 hover:text-[#123b7a]";

export default function ManualPage() {
  return <div className="space-y-8">
    <header className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#102f71] via-[#164887] to-[#0b66a1] p-7 text-white sm:p-10"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#a8dcfb]"><BookOpenText className="size-5" /> Vinyas guide</div><h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">The admin manual</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-[#d8eaff] sm:text-base">A practical guide to managing a website, publishing content, answering messages, and administering the Vinyas platform.</p><div className="mt-7 flex flex-wrap gap-2"><a href="#start" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#143b78] hover:bg-[#eaf2ff]">Start reading <ArrowRight className="size-4" /></a><a href="#help" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Find a fix <CircleHelp className="size-4" /></a></div></header>

    <div className="grid items-start gap-7 xl:grid-cols-[220px_minmax(0,1fr)]"><nav aria-label="Manual contents" className="rounded-2xl border border-[#dce5f1] bg-white p-4 xl:sticky xl:top-6"><p className="px-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#8a9db7]">On this page</p><div className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-1">{contents.map(item => <a key={item.id} href={`#${item.id}`} className="rounded-lg px-2 py-2 text-xs font-semibold text-[#61728e] hover:bg-[#edf4ff] hover:text-[#1d56a4] sm:text-sm">{item.label}</a>)}</div></nav>
      <div className="min-w-0 space-y-6">
        <Section id="start" number="01" title="Start here" description="Choose the path for your account.">
          <div className="grid gap-3 md:grid-cols-2"><div className="rounded-xl border border-[#dce5f1] p-4"><div className="flex items-center gap-2 font-bold text-[#173b77]"><Layers3 className="size-4" /> Workspace admin</div><p className="mt-2">Manage only your assigned website: models, entries, images, notices, messages, and read-only API keys. Start at <Link href="/dashboard" className={link}>Overview</Link>.</p></div><div className="rounded-xl border border-[#dce5f1] p-4"><div className="flex items-center gap-2 font-bold text-[#173b77]"><ShieldCheck className="size-4" /> Vinyas platform admin</div><p className="mt-2">Manage tenant accounts, website URLs, plans, subscriptions, and limits. Start at <Link href="/admins" className={link}>Admins &amp; tenants</Link>.</p></div></div>
          <p>Sign in at <span className={inline}>/login</span> with the email and password assigned to you. The account name appears in the top bar. Use the sign-out icon there when finished. A platform admin does not edit a tenant&apos;s content from the platform account; use that tenant&apos;s own admin account for content work.</p>
        </Section>

        <Section id="website" number="02" title="Your website and live preview" description="Understand where published content appears.">
          <Steps><li>Open <Link href="/content" className={link}>Content Models</Link> and choose a section your website uses.</li><li>Add or edit an entry, then choose <strong>Save &amp; publish</strong>. Saving a draft alone keeps the current website version.</li><li>Use <strong>View website</strong> in the top bar and refresh the site to check the result.</li></Steps>
          <Note>The school, restaurant, and clothing demos use specific API IDs. For example, their About us area reads <code className={inline}>about-us</code>. A model named “About us” with API ID <code className={inline}>blog</code> will not appear there. The <Link href="/content" className={link}>demo section checklist</Link> shows the exact IDs and which sections have published entries.</Note>
          <div className="grid gap-2 sm:grid-cols-3">{[["School", "/demo-school"], ["Restaurant", "/demo-restaurant"], ["Clothing store", "/demo-clothing-store"]].map(([label, href]) => <Link key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-[#dce5f1] px-4 py-3 font-semibold text-[#1d56a4] hover:bg-[#f2f7ff]">{label}<ExternalLink className="size-4" /></Link>)}</div>
          <p>Other customer websites are designed individually. Their developers choose which model API IDs to read and where to display them. Creating a model makes it available to the API; it does not add a new visual block to an existing custom website automatically.</p>
        </Section>

        <Section id="models" number="03" title="Content models and templates" description="A model defines the fields editors fill in and the API ID a website reads.">
          <Steps><li>In <Link href="/content" className={link}>Content Models</Link>, choose a suggested demo section or <strong>+ New model</strong>.</li><li>Choose <strong>Single</strong> for one page or set of details, such as About us or Contact details. Choose <strong>Collection</strong> for multiple records, such as products, staff, testimonials, or menu items.</li><li>Add fields, select their types, mark required fields, then create the model. Open it to add entries.</li></Steps>
          <p>Field types include text, long text, number, date, boolean, color, choices, image, multiple images, media, references, JSON, arrays, and SEO data. Reference fields point to another content model; configure their target before saving. JSON and array values must use valid JSON syntax, such as <code className={inline}>{'{"key":"value"}'}</code> or <code className={inline}>{'["first","second"]'}</code>.</p>
          <p><Link href="/content/templates" className={link}>Template Gallery</Link> installs related models for a blog, news site, or portfolio. Preview the models first. Installation does not overwrite existing models; add and publish entries afterward. You can customize generated models within the editor&apos;s field-change rules.</p>
          <Note>Choose the API ID carefully when creating a model. Websites and app integrations use it to find content. The editor can change a model&apos;s name and safe field labels, but the API ID is fixed after creation.</Note>
        </Section>

        <Section id="entries" number="04" title="Entries and publishing" description="Keep work private until it is ready for visitors.">
          <Steps><li>Open a model, choose <strong>+ Add entry</strong>, and fill in its fields. Collection entries also have a unique entry slug.</li><li>Choose <strong>Save draft</strong> to keep editing privately, or <strong>Save &amp; publish</strong> to make it available to the website and public API.</li><li>To revise a live entry, edit its draft and publish again. The previous published version stays live until that publish succeeds.</li><li>Use <strong>Published history → Restore</strong> to copy an older revision into a draft; review it and publish again to make it live.</li></Steps>
          <p>Use the All, Published, and Draft filters to find entries. <strong>Unpublish</strong> removes an entry from public results. Deleting an entry requires unpublishing it first. If another editor changed an entry while you were working, use <strong>Reload latest</strong>, review the newer version, and reapply your changes.</p>
        </Section>

        <Section id="media" number="05" title="Images and media" description="Upload images directly from the editor or reuse an existing upload.">
          <Steps><li>Open an entry or <Link href="/notices" className={link}>notice</Link> with an image field.</li><li>Choose a file to upload or pick a previously uploaded image in the media selector.</li><li>Wait for upload to finish before saving or publishing. Preview the selection, then remove or replace it if needed.</li></Steps>
          <p>Accepted image formats are JPEG, PNG, WebP, GIF, and AVIF, up to 10 MB each. Images are stored in Vinyas object storage. A published image becomes publicly readable only while published content or a published notice references it; draft-only uploads remain private.</p>
        </Section>

        <Section id="notices" number="06" title="Notices" description="Publish announcements without changing a content model.">
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><Megaphone className="size-4" /> <Link href="/notices" className={link}>Open Notices</Link></div>
          <Steps><li>Choose <strong>New notice</strong>; enter a title and body, and optionally select an image.</li><li>Choose <strong>Save draft</strong> to keep it private, or <strong>Publish</strong> to show it on supported websites and the public notices API.</li><li>Search or filter notices by Draft and Published. Open a notice to edit, unpublish, or restore a past revision.</li></Steps>
          <p>Restoring a notice creates a draft; publish it to change the live notice. Unpublish before deleting. A website must be designed to display notices; the three built-in demo sites include notice areas.</p>
        </Section>

        <Section id="inbox" number="07" title="Contact inbox" description="Messages sent through a website form appear in that website's workspace.">
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><MessageSquareText className="size-4" /> <Link href="/inbox" className={link}>Open Contact inbox</Link></div>
          <Steps><li>Use search and the New, Read, or Resolved filter to find a message.</li><li>Open it to see the visitor&apos;s details and message. Change its status as you follow up.</li><li>Add a private note for your team, then save. Delete only when the message is no longer needed.</li></Steps>
          <p>The Overview page shows new-message counts. Website contact forms must send the correct tenant slug. Staff mobile alerts depend on push permission, device registration, and working notification credentials; the inbox remains the source of truth for messages.</p>
        </Section>

        <Section id="integrations" number="08" title="API keys and Code Generator" description="Connect a custom website or app to published content.">
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><KeyRound className="size-4" /> <Link href="/settings/api-keys" className={link}>Open API keys</Link></div>
          <Steps><li>Give an API key a clear name, select an expiration period or custom date, and choose <strong>Generate API key</strong>.</li><li>Copy the full key immediately; it is shown only once. Keep it in the website&apos;s server environment, not in browser or mobile source code.</li><li>Open any model&apos;s <strong>Code Generator</strong>. Select fields, a filter, sort order, page, limit, and relationship population where available. Choose REST or GraphQL and JavaScript or TypeScript, then copy the code or query.</li></Steps>
          <p>Keys are scoped to one workspace and read published content and notices. The key list shows status, creation, expiry, and last use. Revoke a key to stop its access; delete a revoked record when no longer needed. Rotate keys before expiry and update the consuming server before revoking the old key.</p>
          <Note>Generated requests use the model&apos;s actual API ID and fields. Test them on a server with a valid key. Subscription limits or disabled features can prevent API access or key creation.</Note>
        </Section>

        <Section id="mobile" number="09" title="Staff mobile app" description="Use Vinyas on a staff device with the same workspace account.">
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><Smartphone className="size-4" /> Mobile workflow</div>
          <p>Sign in with your workspace admin email and password. The Home screen previews the workspace website. The app also provides content, notices, inbox, and account screens. Content and notice changes still require publishing before a website shows them.</p>
          <p>Allow notifications on the device to receive new website-message alerts. In the app&apos;s Account screen, check <strong>Message alerts</strong> and send a test notification if needed. If an alert does not arrive, open Inbox to confirm whether the message was saved, then check device permission and registration. App updates are separate from website or API deployments.</p>
        </Section>

        <Section id="platform" number="10" title="Platform administration" description="These controls are available to the separate Vinyas superadmin account.">
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><UsersRound className="size-4" /> <Link href="/admins" className={link}>Admins &amp; tenants</Link></div>
          <p>Search administrators and inspect tenant details, activity counts, and website URLs. Create an admin for an existing workspace or a new one. Set a strong initial password and share it securely; the confirmation shows it once. You can change a tenant admin&apos;s password, which invalidates their current web and mobile sessions. Use the own-password form to change your platform password with your current password.</p>
          <p>Set a tenant&apos;s <strong>Live website URL</strong> in its details. The staff app opens this URL on Home. Use HTTPS; the three demo tenants fall back to their built-in preview routes when this field is empty.</p>
          <div className="flex items-center gap-2 font-semibold text-[#173b77]"><Settings2 className="size-4" /> <Link href="/subscriptions" className={link}>Subscriptions</Link></div>
          <p>Create or edit plans with monthly and yearly prices, trial days, limits for models, entries, storage, and monthly API requests, plus feature access. Activate or deactivate a plan for new assignments. Assign a plan to a workspace, change its billing cycle or status, extend its end date, and record a reason. The dashboard shows total, active, trial, expired, cancelled, and suspended subscriptions; search, filter, and open each subscription&apos;s history.</p>
          <Note>Plan prices are configuration values; this panel does not collect payments. Limits and feature access are enforced by the API. Suspended, cancelled, or expired access can prevent publishing or public API reads.</Note>
        </Section>

        <Section id="help" number="11" title="Troubleshooting" description="Check the source of the problem before repeating an action.">
          <div className="overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left text-sm"><thead><tr className="border-b border-[#dce5f1] text-[#173b77]"><th scope="col" className="py-2 pr-4">What you see</th><th scope="col" className="py-2">What to check</th></tr></thead><tbody className="align-top">{[
            ["Entry is missing from the website", "Confirm the entry is published, the website reads that model's exact API ID, and you are viewing the matching workspace. Refresh the site."],
            ["About us is missing on a demo site", "Use the Content Models demo checklist. The model API ID must be about-us, with a published entry containing the fields the page uses."],
            ["Image is missing", "Wait for upload to finish, save and publish the entry, then check that its image field still contains the selected upload."],
            ["Save reports a conflict", "Another editor changed the entry. Use Reload latest, review it, and reapply your edit."],
            ["Contact form succeeded, but no alert arrived", "Check the workspace Inbox first. Then check the mobile app's Message alerts status, device notification permission, and test notification."],
            ["API request fails", "Check the key's workspace, expiry and status; the subscription state; the model API ID; and whether the requested entry is published."],
            ["Action is unavailable", "Check the account role and the workspace subscription's feature access or limits."],
          ].map(([symptom, check]) => <tr key={symptom} className="border-b border-[#edf1f7] last:border-0"><th scope="row" className="py-3 pr-5 font-semibold text-[#172b4d]">{symptom}</th><td className="py-3">{check}</td></tr>)}</tbody></table></div>
          <p>If the problem remains, note the workspace, page URL, action, and exact error message before contacting the Vinyas team. Avoid sending passwords or full API keys in a support message.</p>
        </Section>
      </div>
    </div>
  </div>;
}
