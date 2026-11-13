import { graph } from "@/features/content/api";

export type TenantOption = { id: string; name: string; slug: string; websiteUrl?: string | null };
export type AdminAccount = { id: string; name: string; email: string; role: "admin" | "superadmin"; disabled: boolean; createdAt: string; tenant: TenantOption };
export type AdminPage = { items: AdminAccount[]; total: number; page: number; hasMore: boolean };
export type TenantOverview = { tenant: TenantOption; adminCount: number; sectionCount: number; entryCount: number; publishedEntryCount: number; noticeCount: number; publishedNoticeCount: number; contactCount: number; assetCount: number };
export type CreateAdminInput = { name: string; email: string; password: string; tenantId?: string; tenantName?: string; tenantSlug?: string };

export const listAdminTenants = async () => (await graph<{ adminTenants: TenantOption[] }>(
  "query { adminTenants { id name slug websiteUrl } }"
)).adminTenants;

export const listAdminAccounts = async (page: number, search: string, tenantId: string) => (await graph<{ adminAccounts: AdminPage }>(
  "query($page:Int!,$search:String,$tenantId:ID){adminAccounts(page:$page,limit:20,search:$search,tenantId:$tenantId){items{id name email role disabled createdAt tenant{id name slug}} total page hasMore}}",
  { page, search: search || null, tenantId: tenantId || null }
)).adminAccounts;

export const createAdminAccount = async (input: CreateAdminInput) => (await graph<{ createAdmin: AdminAccount }>(
  "mutation($input:CreateAdminInput!){createAdmin(input:$input){id name email role disabled createdAt tenant{id name slug}}}",
  { input }
)).createAdmin;

export const getTenantOverview = async (id: string) => (await graph<{ tenantOverview: TenantOverview }>(
  "query($id:ID!){tenantOverview(id:$id){tenant{id name slug websiteUrl} adminCount sectionCount entryCount publishedEntryCount noticeCount publishedNoticeCount contactCount assetCount}}",
  { id }
)).tenantOverview;

export const updateTenantWebsite = async (id: string, websiteUrl: string) => (await graph<{ updateTenantWebsite: TenantOption }>(
  "mutation($id:ID!,$websiteUrl:String!){updateTenantWebsite(id:$id,websiteUrl:$websiteUrl){id name slug websiteUrl}}",
  { id, websiteUrl }
)).updateTenantWebsite;

export const resetAdminPassword = async (adminId: string, newPassword: string) => (await graph<{ resetAdminPassword: boolean }>(
  "mutation($adminId:ID!,$newPassword:String!){resetAdminPassword(adminId:$adminId,newPassword:$newPassword)}",
  { adminId, newPassword }
)).resetAdminPassword;

export const changeOwnPassword = async (currentPassword: string, newPassword: string) => (await graph<{ changeOwnPassword: boolean }>(
  "mutation($currentPassword:String!,$newPassword:String!){changeOwnPassword(currentPassword:$currentPassword,newPassword:$newPassword)}",
  { currentPassword, newPassword }
)).changeOwnPassword;
