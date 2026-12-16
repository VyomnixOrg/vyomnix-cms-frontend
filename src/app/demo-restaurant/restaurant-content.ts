export type Entry = { data: Record<string, unknown> };
export type Dish = { id: string; name: string; summary: string; category: string; price: number | null; currency: string; image: string | null };
export type Chef = { name: string; role: string; bio: string; image: string | null };
export type GalleryPhoto = { title: string; caption: string; category: string; image: string };
export type Review = { name: string; quote: string; relationship: string };
export type RestaurantData = { about: Entry[]; contact: Entry[]; siteProfile: Entry[]; items: Entry[]; chefs: Entry[]; staff: Entry[]; testimonials: Entry[]; gallery: Entry[]; faq: Entry[]; notices: { items: { id: string; title: string; body: string; imageUrl: string | null; publishedAt: string }[] } };

export const asset = (name: string) => `/demo-restaurant/${name}.webp`;
export const text = (value: unknown, fallback = "") => typeof value === "string" && value.trim() ? value.trim() : fallback;
export const publicImage = (value: unknown) => typeof value === "string" && /^\/public\/assets\/[a-f\d]{24}$/.test(value) ? value : null;
export const ordered = (entries: Entry[]) => [...entries].sort((a, b) => Number(a.data.displayOrder ?? 999) - Number(b.data.displayOrder ?? 999));
export const price = (dish: Dish) => dish.price === null ? "Ask for details" : `${dish.currency} ${dish.price.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export function toDish({ data }: Entry, index: number): Dish {
  const amount = data.price === null || data.price === undefined || data.price === "" ? NaN : Number(data.price);
  return { id: `dish-${index}`, name: text(data.name, "Seasonal dish"), summary: text(data.summary), category: text(data.category, "From our kitchen"), price: Number.isFinite(amount) && amount >= 0 ? amount : null, currency: text(data.currency, "NPR"), image: publicImage(data.photo) };
}

export const sampleDishes: Dish[] = [
  { id: "house-special", name: "The house special", summary: "Pasta with pesto and sun-dried tomato. Prepared fresh to order and finished with toasted pine nuts and cold-pressed herb oil.", category: "Chef’s special · Main course", price: 850, currency: "NPR", image: asset("pasta") },
  { id: "tomato-broth", name: "Roasted Tomato Broth", summary: "Slow-roasted seasonal tomatoes served with warm country bread (Sample preview).", category: "Starters · Sample", price: 450, currency: "NPR", image: asset("tomato-broth") },
  { id: "garden-plate", name: "Garden plate", summary: "Fresh greens and a bright, seasonal finish.", category: "Main · Vegetarian", price: 620, currency: "NPR", image: asset("garden-plate") },
  { id: "something-sweet", name: "Something sweet", summary: "Chocolate cake to finish the meal.", category: "Desserts", price: 390, currency: "NPR", image: asset("chocolate-cake") },
];

export const sampleChefs: Chef[] = [
  { name: "Aarav Shrestha", role: "Head chef", bio: "Guides the seasonal kitchen with a calm focus on local harvests and balanced, layered flavours.", image: asset("aarav") },
  { name: "Maya Gurung", role: "Sous chef", bio: "Oversees daily prep and bright vegetable-forward dishes shaped by market-fresh greens.", image: asset("maya") },
  { name: "Rohani Adhikari", role: "Pastry chef", bio: "Crafts understated desserts with single-origin chocolate, warm spices, and seasonal fruit.", image: asset("rohani") },
];

export const sampleReviews: Review[] = [
  { name: "Sita Karki", relationship: "Anniversary · Sample", quote: "The house special pasta was deeply comforting, and the warm lighting made our anniversary dinner feel unhurried and personal." },
  { name: "Nabin Thapa", relationship: "Weekend Lunch · Sample", quote: "Fresh greens on the Garden plate tasted like they were picked that morning, and the staff gave us every reason to stay for dessert." },
  { name: "Priya Lama", relationship: "Celebration · Sample", quote: "Warm, understated luxury without any stiffness. The chocolate cake at the end was unforgettable." },
];

export const sampleGallery: GalleryPhoto[] = [
  { title: "Celebration Toasts", category: "Events", caption: "Good company, shared plates, and a table worth gathering around.", image: asset("celebration") },
  { title: "Private Dining Room", category: "Interiors", caption: "A warm setting for intimate celebrations.", image: asset("private-dining") },
  { title: "Kitchen Finishing", category: "Food", caption: "The last thoughtful touch before a dish leaves our kitchen.", image: asset("kitchen") },
  { title: "The Dining Room", category: "Interiors", caption: "Terracotta, natural wood, and a reason to stay longer.", image: asset("dining-room") },
  { title: "Seasonal Pasta", category: "Food", caption: "Our house special, led by fresh seasonal ingredients.", image: asset("pasta") },
];

export function toGallery({ data }: Entry): GalleryPhoto | null {
  const image = publicImage(data.image);
  if (!image) return null;
  const title = text(data.title, "From our restaurant");
  const caption = text(data.caption);
  const category = text(data.category) || (/food|dish|pasta|kitchen|dessert/i.test(`${title} ${caption}`) ? "Food" : /event|celebrat|toast|party/i.test(`${title} ${caption}`) ? "Events" : /interior|room|dining|venue/i.test(`${title} ${caption}`) ? "Interiors" : "Gallery");
  return { image, title, caption, category };
}

export async function loadRestaurant(): Promise<RestaurantData | null> {
  const api = (process.env.CMS_API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000").replace(/\/$/, "");
  try {
    const response = await fetch(`${api}/public/demo/demo-restaurant/graphql`, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", signal: AbortSignal.timeout(5000), body: JSON.stringify({ query: `query Restaurant {
      about: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "about-us") { data }
      contact: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "contact-info") { data }
      siteProfile: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "site-profile") { data }
      items: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "menu-items") { data }
      chefs: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "chefs") { data }
      staff: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "staff") { data }
      testimonials: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "testimonials") { data }
      gallery: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "gallery") { data }
      faq: publishedEntries(tenantSlug: "demo-restaurant", typeSlug: "faq") { data }
      notices: publishedNotices(tenantSlug: "demo-restaurant", limit: 6) { items { id title body imageUrl publishedAt } }
    }` }) });
    if (!response.ok) return null;
    const result = await response.json() as { data?: RestaurantData; errors?: unknown[] };
    return result.errors?.length ? null : result.data ?? null;
  } catch { return null; }
}
