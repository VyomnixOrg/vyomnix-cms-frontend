"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/common/components/ui/button";
import { useToast } from "@/common/components/ToastProvider";
import { changeOwnPassword, getTenantOverview, resetAdminPassword, updateTenantWebsite, type AdminAccount, type TenantOption, type TenantOverview } from "./api";
import { useAuthStore } from "@/features/auth/store";

const previewPaths: Record<string, string> = {
  "demo-school": "/demo-school",
  "demo-restaurant": "/demo-restaurant",
  "demo-clothing-store": "/demo-clothing-store",
};

export function TenantDetails({ tenants }: { tenants: TenantOption[] }) {
  const showToast = useToast();
  const [chosenId, setChosenId] = useState("");
  const selectedId = chosenId || tenants[0]?.id || "";
  const [overview, setOverview] = useState<TenantOverview | null>(null);
  const [error, setError] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [savingWebsite, setSavingWebsite] = useState(false);
  const [websiteSaved, setWebsiteSaved] = useState(false);
  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    getTenantOverview(selectedId).then(result => { if (active) { setOverview(result); setWebsiteUrl(result.tenant.websiteUrl || ""); setWebsiteSaved(false); } })
      .catch(problem => { if (active) setError(problem instanceof Error ? problem.message : "Could not load tenant details"); });
    return () => { active = false; };
  }, [selectedId]);
  const currentOverview = overview?.tenant.id === selectedId ? overview : null;
  const counts = currentOverview ? [
    ["Admins", currentOverview.adminCount], ["Sections", currentOverview.sectionCount], ["Entries", currentOverview.entryCount],
    ["Published entries", currentOverview.publishedEntryCount], ["Notices", currentOverview.noticeCount],
    ["Published notices", currentOverview.publishedNoticeCount], ["Messages", currentOverview.contactCount], ["Images", currentOverview.assetCount],
  ] as const : [];
  return <section className="rounded-xl border bg-card p-5 sm:p-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-xl font-semibold">Tenant details</h2><p className="mt-1 text-sm text-muted-foreground">See what each site has configured and published.</p></div><label className="text-sm font-medium">Choose tenant<select className="mt-1 block min-w-52 rounded-md border bg-background px-3 py-2 text-sm" value={selectedId} onChange={event => { setChosenId(event.target.value); setOverview(null); setError(""); }}><option value="" disabled>Select tenant</option>{tenants.map(item => <option key={item.id} value={item.id}>{item.name} · {item.slug}</option>)}</select></label></div>
    {error && <p role="alert" className="mt-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    {!currentOverview && !error && <p className="mt-5 text-sm text-muted-foreground">{tenants.length ? "Loading tenant details…" : "No tenants yet."}</p>}
    {currentOverview && <><div className="mt-5 flex flex-wrap items-center gap-3"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{currentOverview.tenant.slug}</span>{currentOverview.tenant.websiteUrl ? <a href={currentOverview.tenant.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-800 underline">View website ↗</a> : previewPaths[currentOverview.tenant.slug] && <Link href={previewPaths[currentOverview.tenant.slug]} target="_blank" className="text-sm font-semibold text-blue-800 underline">View public demo ↗</Link>}</div><form className="mt-5 flex flex-col gap-3 rounded-lg border bg-muted/20 p-4 sm:flex-row sm:items-end" onSubmit={async event => { event.preventDefault(); setError(""); setWebsiteSaved(false); setSavingWebsite(true); try { const tenant = await updateTenantWebsite(selectedId, websiteUrl); setOverview(previous => previous ? { ...previous, tenant } : previous); setWebsiteSaved(true); showToast("Website URL saved."); } catch (problem) { const message = problem instanceof Error ? problem.message : "Could not save website URL"; setError(message); showToast(message, "error"); } finally { setSavingWebsite(false); } }}><label className="min-w-0 flex-1 text-sm font-medium">Live website URL<input type="url" inputMode="url" placeholder="https://school.example.com" className="mt-1 block w-full rounded-md border bg-background px-3 py-2 text-sm" value={websiteUrl} onChange={event => { setWebsiteUrl(event.target.value); setWebsiteSaved(false); }} /><span className="mt-1 block text-xs font-normal text-muted-foreground">The staff app opens this site on Home. Use HTTPS; leave blank to clear it. Demo tenants use their Vinyas preview when blank.</span></label><Button type="submit" disabled={savingWebsite}>{savingWebsite ? "Saving…" : "Save website"}</Button>{websiteSaved && <span role="status" className="text-sm text-blue-800">Saved</span>}</form><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{counts.map(([label, value]) => <div key={label} className="rounded-lg border bg-muted/20 p-4"><strong className="block text-2xl">{value}</strong><span className="text-xs text-muted-foreground">{label}</span></div>)}</div></>}
  </section>;
}

export function AdminPasswordReset({ account, onClose }: { account: AdminAccount; onClose: () => void }) {
  const showToast = useToast();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [savedPassword, setSavedPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (password.length < 12) { setError("Use at least 12 characters."); return; }
    setBusy(true);
    try {
      await resetAdminPassword(account.id, password);
      setSavedPassword(password); setPassword(""); setShowPassword(false);
      showToast("Admin password changed. Previous sessions are now invalid.");
    } catch (problem) { const message = problem instanceof Error ? problem.message : "Could not reset password"; setError(message); showToast(message, "error"); }
    finally { setBusy(false); }
  }
  return <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-semibold">Reset admin password</h2><p className="mt-1 text-sm text-muted-foreground">{account.name} · {account.email} · {account.tenant.name}</p></div><button type="button" className="text-sm font-semibold text-muted-foreground underline" onClick={onClose}>Close</button></div>
    {savedPassword ? <div role="status" className="mt-5 rounded-lg border border-blue-200 bg-white p-4 text-sm"><p className="font-semibold text-blue-900">Password changed. The admin&apos;s previous web and mobile sessions are invalid.</p><p className="mt-2">New password: <code className="rounded bg-muted px-2 py-1">{showPassword ? savedPassword : "••••••••••••"}</code></p><div className="mt-3 flex gap-4"><button type="button" className="font-semibold text-blue-800 underline" onClick={() => setShowPassword(value => !value)}>{showPassword ? "Hide" : "Show"}</button><button type="button" className="font-semibold text-blue-800 underline" onClick={() => void navigator.clipboard.writeText(savedPassword).catch(() => setError("Could not copy password; use Show instead."))}>Copy</button></div><p className="mt-3 text-xs text-muted-foreground">Share this password securely. It will disappear when you close this panel.</p></div> : <form onSubmit={submit} className="mt-5 space-y-3"><label className="block max-w-md text-sm font-medium">New password<input required minLength={12} maxLength={128} type={showPassword ? "text" : "password"} autoComplete="new-password" className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 12 characters" /></label><div className="flex gap-4 text-xs"><button type="button" className="font-semibold text-blue-800 underline" onClick={() => { setPassword(crypto.randomUUID().replace(/-/g, "")); setShowPassword(true); }}>Generate password</button><button type="button" className="font-semibold text-blue-800 underline" onClick={() => setShowPassword(value => !value)}>{showPassword ? "Hide" : "Show"}</button></div><p className="text-xs text-amber-900">This will sign the admin out on all devices. Give them the new password through a secure channel.</p><Button type="submit" disabled={busy}>{busy ? "Changing…" : "Change password"}</Button></form>}
    {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
  </section>;
}

export function OwnPasswordChange() {
  const clearSession = useAuthStore(state => state.clearSession);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    setBusy(true);
    try {
      await changeOwnPassword(currentPassword, newPassword);
      clearSession();
      window.location.assign("/login");
    } catch (problem) { setError(problem instanceof Error ? problem.message : "Could not change password"); setBusy(false); }
  }
  return <section className="rounded-xl border bg-card p-5 sm:p-6"><h2 className="text-xl font-semibold">Change my password</h2><p className="mt-1 text-sm text-muted-foreground">Enter your current password. You will sign in again after the change.</p><form className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={submit}><label className="text-sm font-medium">Current password<input required type="password" autoComplete="current-password" className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} /></label><label className="text-sm font-medium">New password<input required minLength={12} maxLength={128} type="password" autoComplete="new-password" className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" value={newPassword} onChange={event => setNewPassword(event.target.value)} /></label><Button type="submit" disabled={busy}>{busy ? "Changing…" : "Change password"}</Button></form>{error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}</section>;
}
