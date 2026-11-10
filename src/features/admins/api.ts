import { graph } from "@/features/content/api";

export type TenantOption = { id: string; name: string; slug: string };
export type AdminAccount = { id: string; name: string; email: string; role: "admin" | "superadmin"; disabled: boolean; createdAt: string; tenant: TenantOption };
export type AdminPage = { items: AdminAccount[]; total: number; page: number; hasMore: boolean };
export type CreateAdminInput = { name: string; email: string; password: string; tenantId?: string; tenantName?: string; tenantSlug?: string };

export const listAdminTenants = async () => (await graph<{ adminTenants: TenantOption[] }>(
  "query { adminTenants { id name slug } }"
)).adminTenants;

export const listAdminAccounts = async (page: number, search: string, tenantId: string) => (await graph<{ adminAccounts: AdminPage }>(
  "query($page:Int!,$search:String,$tenantId:ID){adminAccounts(page:$page,limit:20,search:$search,tenantId:$tenantId){items{id name email role disabled createdAt tenant{id name slug}} total page hasMore}}",
  { page, search: search || null, tenantId: tenantId || null }
)).adminAccounts;

export const createAdminAccount = async (input: CreateAdminInput) => (await graph<{ createAdmin: AdminAccount }>(
  "mutation($input:CreateAdminInput!){createAdmin(input:$input){id name email role disabled createdAt tenant{id name slug}}}",
  { input }
)).createAdmin;
