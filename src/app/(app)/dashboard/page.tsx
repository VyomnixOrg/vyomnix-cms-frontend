"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Layers3, LogOut, Megaphone, Inbox, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/common/components/ui/button";
import { logout } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";
import { graph, listTypes } from "@/features/content/api";
import { contactCounts } from "@/features/workflow/api";

export default function DashboardPage() {
  const router = useRouter();
  const user = useAuthStore(state => state.user);
  const [loggingOut, setLoggingOut] = useState(false);
  const [newContacts, setNewContacts] = useState<number | null>(null);
  const [sectionCount, setSectionCount] = useState<number | null>(null);
  const [tenant, setTenant] = useState<{ name: string; slug: string } | null>(null);

  useEffect(() => {
    void Promise.all([contactCounts(), listTypes(), graph<{ currentTenant: { name: string; slug: string } }>("query { currentTenant { name slug } }")])
      .then(([counts, types, result]) => { setNewContacts(counts.new); setSectionCount(types.length); setTenant(result.currentTenant); })
      .catch(() => {});
  }, []);
  async function handleLogout() { setLoggingOut(true); try { await logout(); } finally { router.replace("/login"); } }

  return <div className="space-y-8">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{tenant?.name ?? "Your website"}</p><h1 className="text-3xl font-semibold">Good to see you{user ? `, ${user.name.split(" ")[0]}` : ""}.</h1><p className="mt-2 text-sm text-muted-foreground">Here is what needs your attention and how to update the website.</p></div>{tenant?.slug === "demo-school" && <Link href="/demo-school" target="_blank" className="inline-flex items-center gap-2 rounded-md bg-[#184b35] px-4 py-2 text-sm font-medium text-white hover:bg-[#276443]">View live website <ArrowUpRight className="size-4" /></Link>}</header>
    <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-xl border bg-card p-5"><p className="text-sm text-muted-foreground">Website sections</p><strong className="mt-1 block text-3xl">{sectionCount ?? "—"}</strong><Link href="/content" className="mt-3 inline-block text-xs font-semibold text-emerald-800 hover:underline">Manage sections →</Link></div><div className="rounded-xl border bg-card p-5"><p className="text-sm text-muted-foreground">New enquiries</p><strong className="mt-1 block text-3xl">{newContacts ?? "—"}</strong><Link href="/inbox" className="mt-3 inline-block text-xs font-semibold text-emerald-800 hover:underline">Open inbox →</Link></div><div className="rounded-xl border bg-[#e9f2e9] p-5"><p className="text-sm text-[#5d7562]">Publishing flow</p><strong className="mt-1 block text-lg">Edit → Save → Publish</strong><p className="mt-2 text-xs leading-5 text-[#5d7562]">Only published content appears on the website.</p></div></div>
    <section><h2 className="mb-1 text-xl font-semibold">What would you like to do?</h2><p className="mb-4 text-sm text-muted-foreground">Start with a ready-made section or jump straight to an update.</p><div className="grid gap-3 md:grid-cols-3"><Link href="/content" className="group rounded-xl border bg-card p-5 hover:border-emerald-300 hover:shadow-sm"><Layers3 className="mb-5 size-6 text-emerald-800" /><strong className="block">Edit website content</strong><span className="mt-1 block text-sm leading-6 text-muted-foreground">About us, the head&apos;s message, staff, testimonials, and contact details.</span><span className="mt-5 block text-sm font-semibold text-emerald-800 group-hover:underline">Open content →</span></Link><Link href="/notices" className="group rounded-xl border bg-card p-5 hover:border-emerald-300 hover:shadow-sm"><Megaphone className="mb-5 size-6 text-emerald-800" /><strong className="block">Publish a notice</strong><span className="mt-1 block text-sm leading-6 text-muted-foreground">Share news and announcements with website visitors.</span><span className="mt-5 block text-sm font-semibold text-emerald-800 group-hover:underline">Open notices →</span></Link><Link href="/inbox" className="group rounded-xl border bg-card p-5 hover:border-emerald-300 hover:shadow-sm"><Inbox className="mb-5 size-6 text-emerald-800" /><strong className="block">Reply to enquiries</strong><span className="mt-1 block text-sm leading-6 text-muted-foreground">Read contact messages, track status, and leave private notes.</span><span className="mt-5 block text-sm font-semibold text-emerald-800 group-hover:underline">Open inbox →</span></Link></div></section>
    <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">How publishing works</h2><ol className="mt-4 grid gap-3 text-sm sm:grid-cols-3"><li><span className="mr-2 font-bold text-emerald-800">1.</span>Choose a website section.</li><li><span className="mr-2 font-bold text-emerald-800">2.</span>Add or edit the content and save it.</li><li><span className="mr-2 font-bold text-emerald-800">3.</span>Publish it, then refresh the website.</li></ol></section>
    {user?.role === "superadmin" && <Link href="/admins" className="flex items-center justify-between rounded-xl border bg-card p-5 hover:border-emerald-300 hover:shadow-sm"><span className="flex items-center gap-3"><UsersRound className="size-5 text-emerald-800" /><span><strong className="block">Manage admins & tenants</strong><span className="text-sm text-muted-foreground">View admins or create an account for a website.</span></span></span><ArrowUpRight className="size-4 text-emerald-800" /></Link>}
    <Button variant="outline" onClick={handleLogout} disabled={loggingOut}><LogOut className="size-4" />{loggingOut ? "Logging out..." : "Log out"}</Button>
  </div>;
}
