"use client";

import { type ReactNode, useEffect, useState } from "react";
import { LayoutDashboard, Layers3, Megaphone, Inbox, ExternalLink, Loader2, UsersRound, LogOut, Plus, CreditCard, KeyRound, BookOpenText } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuthStore } from "@/features/auth/store";
import { graph, listTypes, type ContentType } from "@/features/content/api";
import { logout } from "@/features/auth/services";
import modelStyles from "@/features/content/content-models.module.css";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/notices", label: "Notices", icon: Megaphone },
  { href: "/content/templates", label: "Templates", icon: Layers3 },
  { href: "/inbox", label: "Contact inbox", icon: Inbox },
];
const adminNavigation = { href: "/admins", label: "Admins & tenants", icon: UsersRound };
const subscriptionNavigation = { href: "/subscriptions", label: "Subscriptions", icon: CreditCard };
const apiKeysNavigation = { href: "/settings/api-keys", label: "API keys", icon: KeyRound };
const manualNavigation = { href: "/manual", label: "User manual", icon: BookOpenText };
const platformRoutes = ["/admins", "/subscriptions", "/manual"];

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useAuthStore(state => state.status);
  const user = useAuthStore(state => state.user);
  const [websiteHref, setWebsiteHref] = useState("");
  const [models, setModels] = useState<ContentType[]>([]);
  const isPlatformAdmin = user?.role === "superadmin";
  const modelScreen = pathname === "/content" || pathname === "/content/new";
  const visibleNavigation = isPlatformAdmin ? [adminNavigation, subscriptionNavigation, manualNavigation] : [...navigation, apiKeysNavigation, manualNavigation];

  useEffect(() => { if (status === "unauthenticated") router.replace("/login"); }, [status, router]);
  useEffect(() => { if (status !== "authenticated") return; if (isPlatformAdmin && !platformRoutes.includes(pathname)) router.replace("/admins"); if (!isPlatformAdmin && ["/admins", "/subscriptions"].includes(pathname)) router.replace("/dashboard"); }, [status, isPlatformAdmin, pathname, router]);
  useEffect(() => { if (status === "authenticated" && !isPlatformAdmin) void graph<{ currentTenant: { slug: string; websiteUrl: string | null } | null }>("query { currentTenant { slug websiteUrl } }").then(result => {
    const tenant = result.currentTenant;
    setWebsiteHref(tenant?.websiteUrl || (tenant && ["demo-school", "demo-restaurant", "demo-clothing-store"].includes(tenant.slug) ? `/${tenant.slug}` : ""));
  }).catch(() => {}); }, [status, isPlatformAdmin]);
  useEffect(() => { if (status === "authenticated" && !isPlatformAdmin) void listTypes().then(setModels).catch(() => {}); }, [status, isPlatformAdmin, pathname]);
  if (status === "loading") return <main className="flex min-h-svh items-center justify-center"><Loader2 className="size-6 animate-spin text-blue-700" /></main>;
  if (status !== "authenticated") return null;
  if ((isPlatformAdmin && !platformRoutes.includes(pathname)) || (!isPlatformAdmin && ["/admins", "/subscriptions"].includes(pathname))) return null;

  return <div className={`cms-workspace min-h-screen bg-[#f5f7fb] text-[#172b4d] ${modelScreen ? modelStyles.workspace : ""}`}><div className="mx-auto min-h-screen max-w-[1600px] lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
    <aside className="hidden border-r border-[#dce5f1] bg-[#ffffff] px-5 py-7 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:self-start lg:flex-col lg:overflow-y-auto">
      <Link href={isPlatformAdmin ? "/admins" : "/dashboard"} className="mb-10 flex items-center gap-3 px-2"><Image src="/brand/icon.svg" width={44} height={44} alt="" /><span className="text-xl font-bold leading-5 tracking-tight">Vinyas<br /><span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#8293af]">CMS by Vyomnix</span></span></Link>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#8293af]">{isPlatformAdmin ? "Platform" : "Workspace"}</p>
      <nav aria-label="CMS navigation" className="space-y-1">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); const Icon = item.icon; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-[#e5efff] text-[#173b77] shadow-sm" : "text-[#61728e] hover:bg-[#eff5ff] hover:text-[#1e4d95]"}`}><Icon className={`size-[18px] ${active ? "text-[#245eb3]" : "text-[#8da2c1] group-hover:text-[#245eb3]"}`} />{item.label}</Link>; })}</nav>
      {!isPlatformAdmin && <section className="mt-2"><div className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-[#61728e]"><Link href="/content" aria-current={pathname === "/content" ? "page" : undefined} className="flex items-center gap-3"><Layers3 className="size-[18px]" />Content Models</Link><Link href="/content/new" aria-label="Create content model" className="rounded p-1 hover:bg-[#e5efff]"><Plus className="size-4" /></Link></div><div className="ml-4 border-l border-[#dce5f1] pl-2">{models.map(model => <Link key={model.id} href={`/content/${model.id}`} className={`block rounded-lg px-3 py-2 text-sm ${pathname === `/content/${model.id}` ? "bg-[#e5efff] font-semibold text-[#173b77]" : "text-[#61728e] hover:bg-[#eff5ff]"}`}>{model.name}</Link>)}</div></section>}
      {isPlatformAdmin ? <div className="mt-auto rounded-2xl border border-[#d6e3f5] bg-gradient-to-br from-[#eaf2ff] to-[#f6f9ff] p-5"><p className="text-sm font-bold">Vinyas platform</p><p className="mt-1 text-xs leading-5 text-[#637899]">Create tenant admins and review every website from one place.</p></div> : <div className="mt-auto rounded-2xl border border-[#d6e3f5] bg-gradient-to-br from-[#eaf2ff] to-[#f6f9ff] p-5"><span className="text-lg text-[#3b70c2]">✦</span><p className="mt-2 text-sm font-bold">Publishing tip</p><p className="mt-1 text-xs leading-5 text-[#637899]">Save draft to keep working privately. Choose Save & publish when it is ready for your website.</p></div>}
    </aside>
    <div className="min-w-0"><header className="border-b border-[#dce5f1] bg-[#ffffff]/95 backdrop-blur"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:flex-nowrap sm:px-8"><div className="flex items-center gap-3"><Image src="/brand/icon.svg" width={32} height={32} alt="" className="lg:hidden" /><div><p className="text-sm font-bold tracking-tight lg:hidden">Vinyas</p><p className="hidden text-sm font-bold tracking-tight lg:block">{isPlatformAdmin ? "Platform workspace" : "Website workspace"}</p><p className="text-xs text-[#8293af]">{isPlatformAdmin ? "Tenants and administrator accounts" : "Content, announcements, and messages"}</p></div></div><div className="flex items-center gap-3"><span className="hidden rounded-full bg-[#edf3fc] px-3 py-2 text-xs font-semibold text-[#2a5598] sm:inline">{user?.name}</span>{websiteHref && <Link href={websiteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-[#c9daf4] bg-white px-3 py-2 text-xs font-semibold text-[#2255a0] hover:bg-[#eaf2ff]">View website <ExternalLink className="size-3" /></Link>}<Link href="/forgot-password" aria-label="Reset my password" title="Reset my password" className="inline-flex rounded-full border border-[#dce5f1] bg-white p-2 text-[#506a91] hover:bg-[#edf3fc]"><KeyRound className="size-4" /></Link><button type="button" aria-label="Sign out" title="Sign out" className="rounded-full border border-[#dce5f1] bg-white p-2 text-[#506a91] hover:bg-[#edf3fc]" onClick={() => void logout().finally(() => router.replace("/login"))}><LogOut className="size-4" /></button></div></div>
      <nav aria-label="CMS navigation" className="flex gap-1 overflow-x-auto border-t px-3 py-2 lg:hidden">{visibleNavigation.map(item => { const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`)); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-2 text-xs font-medium ${active ? "bg-blue-50 text-blue-900" : "text-muted-foreground"}`}>{item.label}</Link>; })}{!isPlatformAdmin && <Link href="/content" aria-current={pathname.startsWith("/content") ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-2 text-xs font-medium ${pathname.startsWith("/content") ? "bg-blue-50 text-blue-900" : "text-muted-foreground"}`}>Content Models</Link>}</nav></header>
      <main className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-8 sm:py-11">{children}</main>
    </div>
  </div></div>;
}
