"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { KeyRound, Plus, Search, UsersRound } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import { useToast } from "@/common/components/ToastProvider";
import { useAuthStore } from "@/features/auth/store";
import { createAdminAccount, listAdminAccounts, listAdminTenants, type AdminAccount, type AdminPage, type TenantOption } from "@/features/admins/api";
import { AdminPasswordReset, OwnPasswordChange, TenantDetails } from "@/features/admins/AdminTools";

const inputClass = "mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-blue-700";
const emptyPage: AdminPage = { items: [], total: 0, page: 0, hasMore: false };
const slugFromText = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

export default function AdminsPage() {
  const showToast = useToast();
  const user = useAuthStore(state => state.user);
  const [tenants, setTenants] = useState<TenantOption[]>([]);
  const [admins, setAdmins] = useState<AdminPage>(emptyPage);
  const [page, setPage] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [tenantFilter, setTenantFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [tenantMode, setTenantMode] = useState<"existing" | "new">("existing");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [tenantId, setTenantId] = useState("");
  const [tenantName, setTenantName] = useState("");
  const [tenantSlug, setTenantSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [created, setCreated] = useState<{ email: string; password: string; tenant: string } | null>(null);
  const [showCreatedPassword, setShowCreatedPassword] = useState(false);
  const [resetAccount, setResetAccount] = useState<AdminAccount | null>(null);

  const load = useCallback(async () => {
    const result = await listAdminAccounts(page, search, tenantFilter);
    setAdmins(result);
  }, [page, search, tenantFilter]);
  useEffect(() => {
    if (user?.role !== "superadmin") return;
    setLoading(true);
    void Promise.all([load(), listAdminTenants()]).then(([, options]) => {
      setTenants(options);
      setTenantId(current => current || options[0]?.id || "");
      if (!options.length) setTenantMode("new");
      setError("");
    }).catch(problem => setError(problem instanceof Error ? problem.message : "Could not load admins"))
      .finally(() => setLoading(false));
  }, [load, user?.role]);

  if (user?.role !== "superadmin") return <div className="rounded-xl border bg-card p-8"><h1 className="text-2xl font-semibold">Superadmin access required</h1><p className="mt-2 text-sm text-muted-foreground">Your account cannot manage other admins.</p></div>;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    if (tenantMode === "existing" && !tenantId) { setFormError("Choose a tenant."); return; }
    if (tenantMode === "new" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tenantSlug)) { setFormError("Use a lowercase tenant slug with letters, numbers, and hyphens."); return; }
    if (password.length < 12) { setFormError("Use a password of at least 12 characters."); return; }
    setBusy(true);
    try {
      const account = await createAdminAccount({ name: name.trim(), email: email.trim(), password,
        ...(tenantMode === "existing" ? { tenantId } : { tenantName: tenantName.trim(), tenantSlug }) });
      setCreated({ email: account.email, password, tenant: account.tenant.name });
      showToast(`Admin created for ${account.tenant.name}. Copy the initial password now.`);
      setShowCreatedPassword(false);
      setName(""); setEmail(""); setPassword(""); setShowPassword(false);
      setTenantName(""); setTenantSlug(""); setSlugEdited(false);
      setPage(0); setSearch(""); setSearchText(""); setTenantFilter("");
      try {
        const [nextAdmins, nextTenants] = await Promise.all([listAdminAccounts(0, "", ""), listAdminTenants()]);
        setAdmins(nextAdmins); setTenants(nextTenants);
        setTenantId(nextTenants.find(item => item.id === account.tenant.id)?.id ?? nextTenants[0]?.id ?? "");
      } catch { setError("Admin created, but the list could not refresh. Reload this page to see it."); }
    } catch (problem) { const message = problem instanceof Error ? problem.message : "Could not create admin"; setFormError(message); showToast(message, "error"); }
    finally { setBusy(false); }
  }

  return <div className="space-y-8">
    <header><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Vinyas platform</p><h1 className="text-3xl font-semibold">Admins & tenants</h1><p className="mt-2 text-sm text-muted-foreground">Your platform account is separate from every website. Review tenants and create an admin for an existing or new site.</p></header>
    {error && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}
    <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border bg-card p-5"><UsersRound className="mb-3 size-5 text-blue-800" /><p className="text-sm text-muted-foreground">Admin accounts</p><strong className="text-3xl">{admins.total}</strong></div><div className="rounded-xl border bg-card p-5"><KeyRound className="mb-3 size-5 text-blue-800" /><p className="text-sm text-muted-foreground">Tenants</p><strong className="text-3xl">{tenants.length}</strong></div></div>

    <TenantDetails tenants={tenants} />

    <OwnPasswordChange />

    <section className="rounded-xl border bg-card p-5 sm:p-6"><h2 className="text-xl font-semibold">Create an admin</h2><p className="mt-1 text-sm text-muted-foreground">Each admin belongs to one tenant. The initial password is available in the confirmation until you leave this page.</p>
      {created && <div role="status" className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm"><p className="font-semibold text-blue-900">Created {created.email} for {created.tenant}</p><div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-blue-900">Initial password:</span><code className="rounded bg-white px-2 py-1">{showCreatedPassword ? created.password : "••••••••••••"}</code><button type="button" className="font-semibold text-blue-800 underline" onClick={() => setShowCreatedPassword(value => !value)}>{showCreatedPassword ? "Hide" : "Show"}</button><button type="button" className="font-semibold text-blue-800 underline" onClick={() => void navigator.clipboard.writeText(created.password).catch(() => setFormError("Could not copy password; use Show instead."))}>Copy</button><button type="button" className="ml-auto text-blue-800 underline" onClick={() => setCreated(null)}>Dismiss</button></div><p className="mt-2 text-xs text-blue-800">Share the password securely and ask the admin to change it.</p></div>}
      <form onSubmit={submit} className="mt-5 space-y-5"><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Admin name<input required minLength={2} maxLength={120} className={inputClass} value={name} onChange={event => setName(event.target.value)} placeholder="Site administrator" /></label><label className="text-sm font-medium">Email<input required type="email" maxLength={254} className={inputClass} value={email} onChange={event => setEmail(event.target.value)} placeholder="admin@example.com" /></label></div>
        <div className="max-w-lg"><label className="text-sm font-medium">Initial password<input required minLength={12} maxLength={128} type={showPassword ? "text" : "password"} autoComplete="new-password" className={inputClass} value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 12 characters" /></label><div className="mt-2 flex gap-4 text-xs"><button type="button" className="font-semibold text-blue-800 hover:underline" onClick={() => { setPassword(crypto.randomUUID().replace(/-/g, "")); setShowPassword(true); }}>Generate password</button><button type="button" className="font-semibold text-blue-800 hover:underline" onClick={() => setShowPassword(value => !value)}>{showPassword ? "Hide password" : "Show password"}</button></div></div>
        <fieldset className="space-y-3 rounded-lg border p-4"><legend className="px-1 text-sm font-semibold">Tenant</legend><div className="flex flex-wrap gap-4 text-sm"><label className="flex items-center gap-2"><input type="radio" name="tenantMode" checked={tenantMode === "existing"} disabled={!tenants.length} onChange={() => setTenantMode("existing")} />Existing tenant</label><label className="flex items-center gap-2"><input type="radio" name="tenantMode" checked={tenantMode === "new"} onChange={() => setTenantMode("new")} />New tenant</label></div>
          {tenantMode === "existing" ? <label className="block text-sm font-medium">Choose tenant<select className={inputClass} value={tenantId} onChange={event => setTenantId(event.target.value)}>{tenants.map(item => <option key={item.id} value={item.id}>{item.name} · {item.slug}</option>)}</select></label> : <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Tenant name<input required minLength={2} maxLength={120} className={inputClass} value={tenantName} onChange={event => { setTenantName(event.target.value); if (!slugEdited) setTenantSlug(slugFromText(event.target.value)); }} placeholder="Example School" /></label><label className="text-sm font-medium">Tenant slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" className={inputClass} value={tenantSlug} onChange={event => { setTenantSlug(event.target.value); setSlugEdited(true); }} placeholder="example-school" /></label></div>}
        </fieldset>
        {formError && <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{formError}</p>}
        <Button type="submit" disabled={busy}><Plus className="size-4" />{busy ? "Creating…" : "Create admin"}</Button>
      </form>
    </section>

    <section className="rounded-xl border bg-card p-5 sm:p-6"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-semibold">All admins</h2><p className="mt-1 text-sm text-muted-foreground">Accounts and the tenant each one manages.</p></div><span className="text-xs text-muted-foreground">{admins.total} total</span></div>
      <div className="mt-5 flex flex-wrap gap-3"><form className="flex min-w-[220px] flex-1 gap-2" onSubmit={event => { event.preventDefault(); setPage(0); setSearch(searchText.trim()); }}><input className={inputClass} value={searchText} onChange={event => setSearchText(event.target.value)} placeholder="Search name or email" aria-label="Search admins" /><Button type="submit" variant="outline"><Search className="size-4" />Search</Button></form><select className={`${inputClass} w-auto min-w-44`} aria-label="Filter by tenant" value={tenantFilter} onChange={event => { setTenantFilter(event.target.value); setPage(0); }}><option value="">All tenants</option>{tenants.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>
      {loading ? <p className="mt-6 text-sm text-muted-foreground">Loading admins…</p> : admins.items.length ? <div className="mt-5 divide-y rounded-lg border">{admins.items.map(account => <div key={account.id} className="flex flex-wrap items-center justify-between gap-3 p-4"><div><strong className="block text-sm">{account.name}</strong><span className="text-sm text-muted-foreground">{account.email}</span></div><div className="flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full bg-blue-50 px-2 py-1 font-semibold text-blue-800">{account.tenant.name}</span><span className="text-muted-foreground">{account.tenant.slug}</span>{account.role === "superadmin" && <span className="rounded-full bg-violet-50 px-2 py-1 font-semibold text-violet-800">Superadmin</span>}{account.disabled && <span className="rounded-full bg-red-50 px-2 py-1 font-semibold text-red-800">Disabled</span>}{account.role === "admin" && !account.disabled && account.id !== user.id && <button type="button" className="rounded-md border px-2 py-1 font-semibold text-blue-800 hover:bg-blue-50" onClick={() => setResetAccount(account)}>Change password</button>}</div></div>)}</div> : <p className="mt-6 rounded-lg border border-dashed p-5 text-sm text-muted-foreground">No admins match this filter.</p>}
      {resetAccount && <div className="mt-5"><AdminPasswordReset key={resetAccount.id} account={resetAccount} onClose={() => setResetAccount(null)} /></div>}
      <div className="mt-4 flex items-center justify-between text-sm"><span className="text-muted-foreground">Page {page + 1}</span><div className="flex gap-2"><Button variant="outline" disabled={loading || page === 0} onClick={() => setPage(value => value - 1)}>Previous</Button><Button variant="outline" disabled={loading || !admins.hasMore} onClick={() => setPage(value => value + 1)}>Next</Button></div></div>
    </section>
  </div>;
}
