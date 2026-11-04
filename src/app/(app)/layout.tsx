"use client";

import { type ReactNode, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/store";
import Link from "next/link";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status = useAuthStore((state) => state.status);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <main className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </main>
    );
  }

  if (status !== "authenticated") {
    return null;
  }

  return <main className="mx-auto w-full max-w-5xl p-6"><nav className="mb-8 flex flex-wrap gap-5 border-b pb-4 text-sm"><Link href="/dashboard" className="hover:underline">Dashboard</Link><Link href="/content" className="hover:underline">Content</Link><Link href="/notices" className="hover:underline">Notices</Link><Link href="/inbox" className="hover:underline">Inbox</Link></nav>{children}</main>;
}
