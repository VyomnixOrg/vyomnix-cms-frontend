import { apiClient } from "@/common/services/apiClient";
import { env } from "@/config/env";

export type FieldType = "text" | "longText" | "number" | "boolean" | "date" | "image" | "images";
export type Field = { key: string; label: string; type: FieldType; required: boolean };
export type ContentType = { id: string; name: string; slug: string; mode: "single" | "collection"; fields: Field[] };
export type ContentEntry = { id: string; typeId: string; slug: string; draftData: Record<string, unknown>; publishedData: Record<string, unknown> | null; publishedAt: string | null; updatedAt: string };
export type Asset = { id: string; originalName: string; mimeType: string; size: number; url: string };

async function graph<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await apiClient.post<{ data?: T; errors?: { message: string }[] }>(`${env.apiUrl}/graphql`, { query, variables });
  if (response.data.errors?.length) throw new Error(response.data.errors[0].message);
  if (!response.data.data) throw new Error("Empty GraphQL response");
  return response.data.data;
}
const typeFields = "id name slug mode fields { key label type required }";
const entryFields = "id typeId slug draftData publishedData publishedAt updatedAt";
export const listTypes = async () => (await graph<{ contentTypes: ContentType[] }>(`query { contentTypes { ${typeFields} } }`)).contentTypes;
export const getType = async (id: string) => (await graph<{ contentType: ContentType | null }>(`query($id: ID!) { contentType(id: $id) { ${typeFields} } }`, { id })).contentType;
export const createType = async (input: Omit<ContentType, "id">) => (await graph<{ createContentType: ContentType }>(`mutation($name: String!, $slug: String!, $mode: String!, $fields: [FieldInput!]!) { createContentType(name: $name, slug: $slug, mode: $mode, fields: $fields) { ${typeFields} } }`, input)).createContentType;
export const updateType = async (id: string, name: string, fields: Field[]) => (await graph<{ updateContentType: ContentType }>(`mutation($id: ID!, $name: String!, $fields: [FieldInput!]!) { updateContentType(id: $id, name: $name, fields: $fields) { ${typeFields} } }`, { id, name, fields })).updateContentType;
export const deleteType = async (id: string) => (await graph<{ deleteContentType: boolean }>(`mutation($id: ID!) { deleteContentType(id: $id) }`, { id })).deleteContentType;
export const listEntries = async (typeId: string) => (await graph<{ entries: ContentEntry[] }>(`query($typeId: ID!) { entries(typeId: $typeId) { ${entryFields} } }`, { typeId })).entries;
export const createEntry = async (typeId: string, slug: string, data: Record<string, unknown>) => (await graph<{ createEntry: ContentEntry }>(`mutation($typeId: ID!, $slug: String!, $data: JSON!) { createEntry(typeId: $typeId, slug: $slug, data: $data) { ${entryFields} } }`, { typeId, slug, data })).createEntry;
export const saveDraft = async (id: string, data: Record<string, unknown>) => (await graph<{ saveDraft: ContentEntry }>(`mutation($id: ID!, $data: JSON!) { saveDraft(id: $id, data: $data) { ${entryFields} } }`, { id, data })).saveDraft;
export const publishEntry = async (id: string) => (await graph<{ publishEntry: ContentEntry }>(`mutation($id: ID!) { publishEntry(id: $id) { ${entryFields} } }`, { id })).publishEntry;
export const unpublishEntry = async (id: string) => (await graph<{ unpublishEntry: ContentEntry }>(`mutation($id: ID!) { unpublishEntry(id: $id) { ${entryFields} } }`, { id })).unpublishEntry;
export const deleteEntry = async (id: string) => (await graph<{ deleteEntry: boolean }>(`mutation($id: ID!) { deleteEntry(id: $id) }`, { id })).deleteEntry;
export const listAssets = async () => (await apiClient.get<Asset[]>("/assets")).data;
export const uploadAsset = async (file: File) => {
  const form = new FormData(); form.append("image", file);
  return (await apiClient.post<Asset>("/assets", form)).data;
};
