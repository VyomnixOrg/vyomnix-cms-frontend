import { apiClient } from "@/common/services/apiClient";

export type FieldType = "text" | "longText" | "number" | "boolean" | "date" | "image" | "images" | "color" | "enum" | "media" | "reference" | "json" | "array" | "seo";
export type FieldConfig = { options?: string[]; targetTypeId?: string; itemType?: FieldType };
export type Field = { key: string; label: string; type: FieldType; required: boolean; config?: FieldConfig };
export type ContentType = { id: string; name: string; description: string; slug: string; mode: "single" | "collection"; fields: Field[]; updatedAt?: string | null; publishedEntryCount?: number | null; draftEntryCount?: number | null };
export type Revision = { number: number; data: Record<string, unknown>; publishedAt: string; publishedBy: string; publishedByName: string | null };
export type ContentEntry = { id: string; typeId: string; slug: string; draftData: Record<string, unknown>; publishedData: Record<string, unknown> | null; publishedAt: string | null; updatedAt: string; version: number; revisions: Revision[] };
export type Asset = { id: string; originalName: string; mimeType: string; size: number; url: string };

export class ContentConflictError extends Error {}
export async function graph<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await apiClient.post<{ data?: T; errors?: { message: string; extensions?: { code?: string } }[] }>("/graphql", { query, variables }, { baseURL: "" });
  if (response.data.errors?.length) {
    const issue = response.data.errors[0];
    if (issue.extensions?.code === "CONFLICT") throw new ContentConflictError(issue.message);
    throw new Error(issue.message);
  }
  if (!response.data.data) throw new Error("Empty GraphQL response");
  return response.data.data;
}
const typeFields = "id name description slug mode fields { key label type required config }";
const entryFields = "id typeId slug draftData publishedData publishedAt updatedAt version revisions { number data publishedAt publishedBy publishedByName }";
export const listTypes = async () => (await graph<{ contentTypes: ContentType[] }>(`query { contentTypes { ${typeFields} updatedAt publishedEntryCount draftEntryCount } }`)).contentTypes;
export const getType = async (id: string) => (await graph<{ contentType: ContentType | null }>(`query($id: ID!) { contentType(id: $id) { ${typeFields} } }`, { id })).contentType;
export const createType = async (input: Omit<ContentType, "id" | "description"> & { description?: string }) => (await graph<{ createContentType: ContentType }>(`mutation($name: String!, $description: String, $slug: String!, $mode: String!, $fields: [FieldInput!]!) { createContentType(name: $name, description: $description, slug: $slug, mode: $mode, fields: $fields) { ${typeFields} } }`, input)).createContentType;
export const updateType = async (id: string, name: string, fields: Field[]) => (await graph<{ updateContentType: ContentType }>(`mutation($id: ID!, $name: String!, $fields: [FieldInput!]!) { updateContentType(id: $id, name: $name, fields: $fields) { ${typeFields} } }`, { id, name, fields })).updateContentType;
export const deleteType = async (id: string) => (await graph<{ deleteContentType: boolean }>(`mutation($id: ID!) { deleteContentType(id: $id) }`, { id })).deleteContentType;
export const regeneratePublicApiKey = async () => (await graph<{ regeneratePublicApiKey: string }>("mutation { regeneratePublicApiKey }")).regeneratePublicApiKey;
export const listEntries = async (typeId: string) => (await graph<{ entries: ContentEntry[] }>(`query($typeId: ID!) { entries(typeId: $typeId) { ${entryFields} } }`, { typeId })).entries;
export const getEntry = async (id: string) => (await graph<{ entry: ContentEntry | null }>(`query($id: ID!) { entry(id: $id) { ${entryFields} } }`, { id })).entry;
export const createEntry = async (typeId: string, slug: string, data: Record<string, unknown>) => (await graph<{ createEntry: ContentEntry }>(`mutation($typeId: ID!, $slug: String!, $data: JSON!) { createEntry(typeId: $typeId, slug: $slug, data: $data) { ${entryFields} } }`, { typeId, slug, data })).createEntry;
export const saveDraft = async (id: string, data: Record<string, unknown>, expectedVersion: number) => (await graph<{ saveDraft: ContentEntry }>(`mutation($id: ID!, $data: JSON!, $expectedVersion: Int!) { saveDraft(id: $id, data: $data, expectedVersion: $expectedVersion) { ${entryFields} } }`, { id, data, expectedVersion })).saveDraft;
export const publishEntry = async (id: string, expectedVersion: number) => (await graph<{ publishEntry: ContentEntry }>(`mutation($id: ID!, $expectedVersion: Int!) { publishEntry(id: $id, expectedVersion: $expectedVersion) { ${entryFields} } }`, { id, expectedVersion })).publishEntry;
export const unpublishEntry = async (id: string, expectedVersion: number) => (await graph<{ unpublishEntry: ContentEntry }>(`mutation($id: ID!, $expectedVersion: Int!) { unpublishEntry(id: $id, expectedVersion: $expectedVersion) { ${entryFields} } }`, { id, expectedVersion })).unpublishEntry;
export const restoreRevision = async (id: string, number: number, expectedVersion: number) => (await graph<{ restoreRevision: ContentEntry }>(`mutation($id: ID!, $number: Int!, $expectedVersion: Int!) { restoreRevision(id: $id, number: $number, expectedVersion: $expectedVersion) { ${entryFields} } }`, { id, number, expectedVersion })).restoreRevision;
export const deleteEntry = async (id: string, expectedVersion: number) => (await graph<{ deleteEntry: boolean }>(`mutation($id: ID!, $expectedVersion: Int!) { deleteEntry(id: $id, expectedVersion: $expectedVersion) }`, { id, expectedVersion })).deleteEntry;
export const listAssets = async () => (await apiClient.get<Asset[]>("/assets")).data;
export const uploadAsset = async (file: File) => {
  const form = new FormData(); form.append("image", file);
  return (await apiClient.post<Asset>("/assets", form)).data;
};
