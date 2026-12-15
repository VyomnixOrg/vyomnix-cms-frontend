export type Entry = { data: Record<string, unknown> };
export type Product = { id: string; name: string; summary: string; price: number | null; currency: string; category: string; image: string | null };
export type Notice = { id: string; title: string; body: string; imageUrl: string | null; publishedAt: string };
export type ClothingData = { about: Entry[]; contact: Entry[]; siteProfile: Entry[]; items: Entry[]; testimonials: Entry[]; gallery: Entry[]; faq: Entry[]; notices: { items: Notice[] } };

export const asset = (name: string) => `/demo-clothing/${name}.webp`;
export const text = (value: unknown, fallback = "") => typeof value === "string" && value.trim() ? value.trim() : fallback;
export const publicImage = (value: unknown) => typeof value === "string" && /^\/public\/assets\/[a-f\d]{24}$/.test(value) ? value : null;
export const ordered = (entries: Entry[]) => [...entries].sort((a, b) => Number(a.data.displayOrder ?? 999) - Number(b.data.displayOrder ?? 999));

export function formatPrice(amount: number | null, currency = "NPR") {
  return amount !== null ? `${currency} ${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}` : "Enquire for details";
}

export function toProduct(entry: Entry, index: number): Product {
  const item = entry.data;
  const amount = item.price === null || item.price === undefined || item.price === "" ? NaN : Number(item.price);
  return { id: `published-${index}`, name: text(item.name, "Untitled piece"), summary: text(item.summary), price: Number.isFinite(amount) && amount >= 0 ? amount : null, currency: text(item.currency, "NPR"), category: text(item.category, "Collection"), image: publicImage(item.photo) };
}

export const sampleProducts: Product[] = [
  { id: "form-shirt", name: "The Form Shirt", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Tops", image: asset("form-shirt") },
  { id: "second-skin-knit", name: "Second Skin Knit", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Layers", image: asset("second-skin-knit") },
  { id: "everyday-trouser", name: "Everyday Trouser", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Bottoms", image: asset("everyday-trouser") },
  { id: "linen-short", name: "Pleated Linen Short", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Bottoms", image: asset("linen-short") },
  { id: "fitting-tshirt", name: "Body Fitting T-Shirt", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Tops", image: asset("fitting-tshirt") },
  { id: "weekend-jacket", name: "The Weekend Jacket", summary: "100% Organic Cotton", price: 2600, currency: "NPR", category: "Layers", image: asset("weekend-jacket") },
];

export const sampleFeatured: Product = { id: "linen-shirt", name: "Everyday Linen Shirt", summary: "Thoughtful silhouettes, tactile fabrics, and pieces designed to be worn on repeat.", price: 3400, currency: "NPR", category: "Featured piece", image: asset("hero") };

export const sampleFootwear: Product[] = [
  { id: "weekend-low-top", name: "The Weekend Low-Top", summary: "Built for Kathmandu pavements and quiet mornings. Supple neutral tones and cushioned footbeds that pair effortlessly with our relaxed trousers.", price: 7400, currency: "NPR", category: "Footwear", image: asset("weekend-low-top") },
  ...[
    ["canvas-sneaker", "The Everyday Canvas"], ["city-high-top", "The City High-Top"],
    ["pastel-sneaker", "The Pastel Low-Top"], ["floral-heel", "The Floral Heel"],
    ["studio-loafer", "The Studio Loafer"], ["daily-runner", "The Daily Runner"], ["everyday-platform", "The Everyday Platform"],
  ].map(([id, name]) => ({ id, name, summary: "Ask our team about materials, fit, and availability for this piece.", price: null, currency: "NPR", category: "Footwear", image: asset(id) })),
];

export async function loadClothing(): Promise<ClothingData | null> {
  const api = (process.env.CMS_API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000").replace(/\/$/, "");
  try {
    const response = await fetch(`${api}/public/demo/demo-clothing-store/graphql`, {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ query: `query DemoSite($tenant: String!, $items: String!) {
        about: publishedEntries(tenantSlug: $tenant, typeSlug: "about-us") { data }
        contact: publishedEntries(tenantSlug: $tenant, typeSlug: "contact-info") { data }
        siteProfile: publishedEntries(tenantSlug: $tenant, typeSlug: "site-profile") { data }
        items: publishedEntries(tenantSlug: $tenant, typeSlug: $items) { data }
        testimonials: publishedEntries(tenantSlug: $tenant, typeSlug: "testimonials") { data }
        gallery: publishedEntries(tenantSlug: $tenant, typeSlug: "gallery") { data }
        faq: publishedEntries(tenantSlug: $tenant, typeSlug: "faq") { data }
        notices: publishedNotices(tenantSlug: $tenant, limit: 6) { items { id title body imageUrl publishedAt } }
      }`, variables: { tenant: "demo-clothing-store", items: "products" } }),
    });
    if (!response.ok) return null;
    const result = await response.json() as { data?: ClothingData; errors?: unknown[] };
    return result.errors?.length ? null : result.data ?? null;
  } catch { return null; }
}
