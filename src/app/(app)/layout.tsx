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
  const [demoTenant, setDemoTenant] = useState(false);
  const visibleNavigation = user?.role === "superadmin" ? [...navigation, adminNavigation] : navigation;

  useEffect(() => { if (status === "unauthenticated") router.replace("/login"); }, [status, router]);
  useEffect(() => { if (status === "authenticated") void graph<{ currentTenant: { slug: string } }>("query { currentTenant { slug } }").then(result => setDemoTenant(result.currentTenant.slug === "demo-school")).catch(() => {}); }, [status]);
  if (status === "loading") return <main className="flex min-h-svh items-center justify-center"><Loader2 className="size-6 animate-spin text-emerald-700" /></main>;
  if (status !== "authenticated") return null;

  return <div className="min-h-screen bg-[#f6f8f5] text-[#20372c]"><div className="mx-auto min-h-screen max-w-[1500px] lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
    <aside className="hidden border-r border-[#e4eae2] bg-white px-5 py-7 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:self-start lg:flex-col lg:overflow-y-auto">
      <Link href="/dashboard" className="mb-10 flex items-center gap-3 px-2"><span className="flex size-10 items-center justify-center rounded-xl bg-[#184b35] text-xl font-bold text-white">V</span><span className="text-base font-semibold leading-5">Vyomnix<br /><span className="text-sm font-normal text-muted-foreground">CMS workspace</span></span></Link>
      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Manage</p>
      <nav aria-label="CMS navigation" className="space-y-1">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); const Icon = item.icon; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${active ? "bg-emerald-50 text-emerald-900" : "text-[#506255] hover:bg-[#f2f5f1]"}`}><Icon className="size-4" />{item.label}</Link>; })}</nav>
      <div className="mt-auto rounded-xl bg-[#eaf2e9] p-4"><p className="text-sm font-semibold">Publishing tip</p><p className="mt-1 text-xs leading-5 text-[#597260]">Save draft to keep working privately. Choose Save & publish when it is ready for your website.</p></div>
    </aside>
    <div className="min-w-0"><header className="border-b border-[#e4eae2] bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8"><div className="flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-lg bg-[#184b35] font-bold text-white lg:hidden">V</span><div><p className="text-sm font-semibold">Website workspace</p><p className="text-xs text-muted-foreground">Content, announcements, and messages</p></div></div><div className="flex items-center gap-3"><span className="hidden text-sm text-muted-foreground sm:inline">{user?.name}</span>{demoTenant && <Link href="/demo-school" target="_blank" className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium hover:bg-muted">Demo site <ExternalLink className="size-3" /></Link>}</div></div>
      <nav aria-label="CMS navigation" className="flex gap-1 overflow-x-auto border-t px-3 py-2 lg:hidden">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-2 text-xs font-medium ${active ? "bg-emerald-50 text-emerald-900" : "text-muted-foreground"}`}>{item.label}</Link>; })}</nav></header>
      <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">{children}</main>
    </div>
  </div></div>;
}
