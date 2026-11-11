"use client";

import { type ReactNode, useEffect, useState } from "react";
import { LayoutDashboard, Layers3, Megaphone, Inbox, ExternalLink, Loader2, UsersRound } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/store";
import { graph } from "@/features/content/api";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/content", label: "Website content", icon: Layers3 },
  { href: "/notices", label: "Notices", icon: Megaphone },
  { href: "/inbox", label: "Contact inbox", icon: Inbox },
];
const adminNavigation = { href: "/admins", label: "Admins & tenants", icon: UsersRound };

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useAuthStore(state => state.status);
  const user = useAuthStore(state => state.user);
  const [demoPath, setDemoPath] = useState("");
  const visibleNavigation = user?.role === "superadmin" ? [...navigation, adminNavigation] : navigation;

  useEffect(() => { if (status === "unauthenticated") router.replace("/login"); }, [status, router]);
  useEffect(() => { if (status === "authenticated") void graph<{ currentTenant: { slug: string } }>("query { currentTenant { slug } }").then(result => {
    const slug = result.currentTenant.slug;
    setDemoPath(["demo-school", "demo-restaurant", "demo-clothing-store"].includes(slug) ? `/${slug}` : "");
  }).catch(() => {}); }, [status]);
  if (status === "loading") return <main className="flex min-h-svh items-center justify-center"><Loader2 className="size-6 animate-spin text-emerald-700" /></main>;
  if (status !== "authenticated") return null;

  return <div className="cms-workspace min-h-screen bg-[#f5f6f2] text-[#20372c]"><div className="mx-auto min-h-screen max-w-[1600px] lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
    <aside className="hidden border-r border-[#d9e4d9] bg-[#fdfefa] px-5 py-7 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:self-start lg:flex-col lg:overflow-y-auto">
      <Link href="/dashboard" className="mb-10 flex items-center gap-3 px-2"><span className="flex size-11 items-center justify-center rounded-xl bg-[#153d31] font-serif text-2xl font-bold text-[#f5deb1] shadow-md shadow-emerald-950/15">V</span><span className="text-lg font-semibold leading-5 tracking-tight">Vyomnix<br /><span className="text-xs font-medium tracking-[.12em] text-[#829387]">CONTENT STUDIO</span></span></Link>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#8b9b8d]">Workspace</p>
      <nav aria-label="CMS navigation" className="space-y-1">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); const Icon = item.icon; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-[#dcebe0] text-[#153d31] shadow-sm" : "text-[#60746a] hover:bg-[#eef4eb] hover:text-[#244b38]"}`}><Icon className={`size-[18px] ${active ? "text-[#1a6044]" : "text-[#8ba092] group-hover:text-[#1a6044]"}`} />{item.label}</Link>; })}</nav>
      <div className="mt-auto rounded-2xl border border-[#d6e8d5] bg-gradient-to-br from-[#e9f4e7] to-[#f7f7e9] p-5"><span className="text-lg text-[#9e7c3e]">✦</span><p className="mt-2 text-sm font-bold">Publishing tip</p><p className="mt-1 text-xs leading-5 text-[#597260]">Save draft to keep working privately. Choose Save & publish when it is ready for your website.</p></div>
    </aside>
    <div className="min-w-0"><header className="border-b border-[#e1e9df] bg-[#fffefb]/95 backdrop-blur"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8"><div className="flex items-center gap-3"><span className="flex size-8 items-center justify-center rounded-lg bg-[#184b35] font-bold text-white lg:hidden">V</span><div><p className="text-sm font-bold tracking-tight">Website workspace</p><p className="text-xs text-[#87978a]">Content, announcements, and messages</p></div></div><div className="flex items-center gap-3"><span className="hidden rounded-full bg-[#edf3ea] px-3 py-2 text-xs font-semibold text-[#376149] sm:inline">{user?.name}</span>{demoPath && <Link href={demoPath} target="_blank" className="inline-flex items-center gap-1 rounded-full border border-[#c6dccb] bg-white px-3 py-2 text-xs font-semibold text-[#1d5b3e] hover:bg-[#eaf4e9]">View website <ExternalLink className="size-3" /></Link>}</div></div>
      <nav aria-label="CMS navigation" className="flex gap-1 overflow-x-auto border-t px-3 py-2 lg:hidden">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-2 text-xs font-medium ${active ? "bg-emerald-50 text-emerald-900" : "text-muted-foreground"}`}>{item.label}</Link>; })}</nav></header>
      <main className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-8 sm:py-11">{children}</main>
    </div>
  </div></div>;
}
