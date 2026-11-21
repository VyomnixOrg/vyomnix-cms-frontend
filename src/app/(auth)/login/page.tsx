import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Sign in to your account to continue
        </p>
      </div>

      <LoginForm />
      <p className="text-center text-sm text-muted-foreground">New to Vinyas? <Link href="/signup" className="font-semibold text-[#0b628f] underline">Create a workspace</Link></p>
      <p className="text-center text-xs text-muted-foreground"><Link href="/privacy" className="font-semibold text-[#0b628f] underline underline-offset-4 hover:text-[#084a70]">Privacy policy</Link><span aria-hidden="true" className="mx-2">·</span><Link href="/delete-account" className="font-semibold text-[#0b628f] underline underline-offset-4 hover:text-[#084a70]">Delete account</Link></p>

    </section>
  );
}
