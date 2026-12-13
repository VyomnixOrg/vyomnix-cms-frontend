"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import { FormField } from "@/features/auth/components/FormField";
import { completePasswordReset, requestPasswordReset } from "@/features/auth/services";

export default function ForgotPasswordPage() {
  const [stage, setStage] = useState<"email" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);
  useEffect(() => {
    if (!cooldown) return;
    const timer = setTimeout(() => setCooldown(value => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function sendCode() {
    setBusy(true); setError("");
    try {
      setMessage(await requestPasswordReset(email)); setEmail(email.trim().toLowerCase()); setStage("reset"); setCooldown(60); setCode("");
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Could not request a reset code. Please try again."); }
    finally { setBusy(false); }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (stage === "email") { await sendCode(); return; }
    setError("");
    if (password !== confirmation) { setError("The passwords do not match."); return; }
    setBusy(true);
    try {
      await completePasswordReset(email, code, password);
      setPassword(""); setConfirmation(""); setCode(""); setMessage(""); setStage("done");
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Could not reset your password. Please try again."); }
    finally { setBusy(false); }
  }

  if (stage === "done") return <div className="space-y-5"><CheckCircle2 className="size-10 text-[#24553b]" /><h1 className="text-3xl font-semibold tracking-tight">Password reset</h1><p role="status" className="text-sm leading-6 text-muted-foreground">Your password has been changed. All previous web and mobile sessions have been signed out.</p><Button asChild className="w-full"><Link href="/login">Back to sign in</Link></Button></div>;
  return <div className="space-y-6"><header><KeyRound className="mb-4 size-8 text-[#24553b]" /><h1 className="text-3xl font-semibold tracking-tight">{stage === "email" ? "Forgot your password?" : "Choose a new password"}</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">{stage === "email" ? "Enter your admin account’s email address to request a recovery code." : "Enter the 8-digit code from your email. Codes expire after 10 minutes."}</p></header>
    {message && <p role="status" className="rounded-md border border-[#cee2d3] bg-[#eff7f0] p-3 text-sm leading-6 text-[#24553b]">{message}</p>}
    {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    <form onSubmit={submit} className="space-y-4">
      <FormField id="recovery-email" label="Account email" type="email" required maxLength={254} autoComplete="email" value={email} readOnly={stage === "reset"} disabled={busy} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" />
      {stage === "reset" && <><FormField id="recovery-code" label="Recovery code" type="text" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{8}" minLength={8} maxLength={16} value={code} disabled={busy} onChange={event => setCode(event.target.value.replace(/\D/g, "").slice(0, 8))} placeholder="8-digit code" /><FormField id="recovery-password" label="New password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" value={password} disabled={busy} onChange={event => setPassword(event.target.value)} /><p className="text-xs text-muted-foreground">Use a passphrase with at least 12 characters.</p><FormField id="recovery-confirmation" label="Confirm new password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" value={confirmation} disabled={busy} onChange={event => setConfirmation(event.target.value)} /></>}
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait…" : stage === "email" ? "Send recovery code" : "Reset password"}</Button>
    </form>
    {stage === "reset" && <div className="flex flex-wrap justify-between gap-3 text-sm"><button type="button" disabled={busy || cooldown > 0} className="font-medium text-[#24553b] disabled:opacity-50" onClick={() => void sendCode()}>{cooldown ? `Resend in ${cooldown}s` : "Resend code"}</button><button type="button" disabled={busy} className="text-muted-foreground hover:underline" onClick={() => { setStage("email"); setCode(""); setPassword(""); setConfirmation(""); setError(""); setMessage(""); }}>Use a different email</button></div>}
    <Link href="/login" className="block text-center text-sm font-medium text-[#24553b] hover:underline">Back to sign in</Link>
  </div>;
}
