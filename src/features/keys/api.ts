import { graph } from "@/features/content/api";
export type ApiKeyRecord = { id: string; name: string; prefix: string; status: string; createdAt: string; expiresAt: string | null; lastUsedAt: string | null; legacy: boolean };
const fields = "id name prefix status createdAt expiresAt lastUsedAt legacy";
export const listApiKeys = async () => (await graph<{ apiKeys: ApiKeyRecord[] }>(`query{apiKeys{${fields}}}`)).apiKeys;
export const createApiKey = async (name: string, expiresAt: string) => (await graph<{ createApiKey: { key: string; record: ApiKeyRecord } }>(`mutation($name:String!,$expiresAt:String!){createApiKey(name:$name,expiresAt:$expiresAt){key record{${fields}}}}`, { name, expiresAt })).createApiKey;
export const revokeApiKey = async (id: string) => (await graph<{ revokeApiKey: boolean }>("mutation($id:ID!){revokeApiKey(id:$id)}", { id })).revokeApiKey;
export const deleteApiKey = async (id: string) => (await graph<{ deleteApiKey: boolean }>("mutation($id:ID!){deleteApiKey(id:$id)}", { id })).deleteApiKey;
