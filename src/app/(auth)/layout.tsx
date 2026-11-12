"use client";

import { type ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/store";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status = useAuthStore((state) => state.status);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  return (
    <main className="grid min-h-svh bg-[#f5f6f2] lg:grid-cols-[1fr_1fr]">
      <div className="relative hidden min-h-svh overflow-hidden bg-[#153d31] text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,37,28,.15),rgba(9,37,28,.9)),url('/demo-images/school-hero.jpg')] bg-cover bg-center opacity-75" aria-hidden="true" />
        <Link href="/" className="relative z-10 flex items-center gap-3 text-xl font-bold tracking-tight"><span className="grid size-11 place-items-center rounded-xl bg-[#f1d8a1] font-serif text-2xl text-[#173d31]">V</span>Vyomnix CMS</Link>
        <div className="relative z-10 max-w-lg"><p className="mb-5 text-xs font-bold tracking-[.25em] text-[#e9d8ad]">YOUR CONTENT STUDIO</p><h2 className="font-serif text-6xl leading-[1.05] tracking-[-.04em]">Every great site starts here.</h2><p className="mt-6 max-w-md text-base leading-7 text-[#e5eee4]">One calm workspace for the stories, images, updates, and messages that keep your website alive.</p><div className="mt-10 flex gap-5 text-sm font-semibold"><Link href="/demo-school" className="border-b border-white/60 pb-1 hover:border-white">School ↗</Link><Link href="/demo-restaurant" className="border-b border-white/60 pb-1 hover:border-white">Restaurant ↗</Link><Link href="/demo-clothing-store" className="border-b border-white/60 pb-1 hover:border-white">Store ↗</Link></div></div>
        <p className="relative z-10 text-xs tracking-wide text-white/70">CONTENT · PUBLISHING · CONNECTION</p>
      </div>
      <div className="flex min-h-svh items-center justify-center px-6 py-12 sm:px-10"><div className="w-full max-w-md rounded-2xl border border-[#dce6dc] bg-[#fffefb] p-7 shadow-[0_22px_60px_rgba(25,57,36,.08)] sm:p-10"><Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#24553b] lg:hidden"><span className="grid size-8 place-items-center rounded-lg bg-[#184b35] font-serif text-xl text-white">V</span>Vyomnix CMS</Link>{children}</div></div>
    </main>
  );
}
