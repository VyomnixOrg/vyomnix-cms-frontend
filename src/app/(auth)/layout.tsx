"use client";

import { type ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/store";
import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useAuthStore((state) => state.status);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (status === "authenticated" && pathname !== "/forgot-password") {
      router.replace(user?.role === "superadmin" ? "/admins" : "/dashboard");
    }
  }, [status, user?.role, router, pathname]);

  return (
    <main className="grid min-h-svh bg-[#f5f6f2] lg:grid-cols-[1fr_1fr]">
      <div className="relative hidden min-h-svh overflow-hidden bg-[#153d31] text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,37,28,.15),rgba(9,37,28,.9)),url('/demo-images/school-hero.jpg')] bg-cover bg-center opacity-75" aria-hidden="true" />
        <Link href="/" className="relative z-10 flex items-center gap-3 tracking-tight"><Image src="/brand/icon.svg" width={44} height={44} alt="" /><span className="text-2xl font-bold leading-5">Vinyas<span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.15em] text-[#d7e8df]">CMS by Vyomnix</span></span></Link>
        <div className="relative z-10 max-w-lg"><p className="mb-5 text-xs font-bold tracking-[.25em] text-[#e9d8ad]">YOUR CONTENT STUDIO</p><h2 className="font-serif text-6xl leading-[1.05] tracking-[-.04em]">Every great site starts here.</h2><p className="mt-6 max-w-md text-base leading-7 text-[#e5eee4]">One calm workspace for the stories, images, updates, and messages that keep your website alive.</p><div className="mt-10 flex gap-5 text-sm font-semibold"><Link href="/demo-school" className="border-b border-white/60 pb-1 hover:border-white">School ↗</Link><Link href="/demo-restaurant" className="border-b border-white/60 pb-1 hover:border-white">Restaurant ↗</Link><Link href="/demo-clothing-store" className="border-b border-white/60 pb-1 hover:border-white">Store ↗</Link></div></div>
        <p className="relative z-10 text-xs tracking-wide text-white/70">CONTENT · PUBLISHING · CONNECTION</p>
      </div>
      <div className="flex min-h-svh items-center justify-center px-6 py-12 sm:px-10"><div className="w-full max-w-md rounded-2xl border border-[#dce6dc] bg-[#fffefb] p-7 shadow-[0_22px_60px_rgba(25,57,36,.08)] sm:p-10"><Link href="/" className="mb-8 inline-flex items-center gap-2 text-[#24553b] lg:hidden"><Image src="/brand/icon.svg" width={36} height={36} alt="" /><span className="text-lg font-bold leading-4">Vinyas<span className="mt-1 block text-[9px] font-semibold uppercase tracking-wider text-[#718c7a]">CMS by Vyomnix</span></span></Link>{children}</div></div>
    </main>
  );
}
