"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/common/components/ui/button";
import Link from "next/link";
import { logout } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";

export default function DashboardPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      router.replace("/login");
    }
  }

  return (
    <div className="space-y-8">
      <header className="space-y-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back{user ? `, ${user.name}` : ""}.
        </p>
      </header>

      {user ? (
        <div className="rounded-lg border bg-card p-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-[120px_1fr]">
            <dt className="text-sm font-medium text-muted-foreground">Name</dt>
            <dd className="text-sm">{user.name}</dd>
            <dt className="text-sm font-medium text-muted-foreground">Email</dt>
            <dd className="text-sm">{user.email}</dd>
          </dl>
        </div>
      ) : null}

      <Link href="/content" className="block rounded-lg border bg-card p-5 hover:bg-muted"><h2 className="font-medium">Manage content</h2><p className="text-sm text-muted-foreground">Create types, edit entries, and publish updates.</p></Link>

      <Button variant="outline" onClick={handleLogout} disabled={loggingOut}>
        <LogOut />
        {loggingOut ? "Logging out..." : "Log out"}
      </Button>
    </div>
  );
}
