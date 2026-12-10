import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Run explicitly against a chosen API. Existing models, entries, and notices are
// left alone so an editor's work is never replaced by sample content.
const api = (process.env.CMS_DEMO_API_URL || "http://api:5000").replace(/\/$/, "");
const photos = join(import.meta.dirname, "../public/demo-images");
const field = (key, label, type, required = false) => ({ key, label, type, required });
const common = {
  "about-us": { name: "About us", mode: "single", fields: [field("title", "Main headline", "text", true), field("description", "Our story", "longText"), field("photo", "Main image", "image")] },
  "contact-info": { name: "Contact details", mode: "single", fields: [field("email", "Public email", "text", true), field("phone", "Phone", "text"), field("address", "Address", "longText"), field("hours", "Opening hours", "text")] },
  testimonials: { name: "Testimonials", mode: "collection", fields: [field("quote", "Quote", "longText", true), field("name", "Name", "text", true), field("relationship", "Relationship", "text"), field("displayOrder", "Display order", "number")] },
  gallery: { name: "Gallery", mode: "collection", fields: [field("title", "Photo title", "text", true), field("image", "Photo", "image", true), field("caption", "Caption", "text"), field("displayOrder", "Display order", "number")] },
};
const itemFields = [field("name", "Name", "text", true), field("summary", "Description", "longText", true), field("price", "Price", "number", true), field("currency", "Currency", "text"), field("category", "Category", "text"), field("photo", "Photo", "image"), field("displayOrder", "Display order", "number")];
const sites = [
  {
    slug: "demo-restaurant", email: "restaurant-admin@vinyas.com", passwordEnv: "DEMO_RESTAURANT_PASSWORD", itemSlug: "menu-items", itemName: "Menu items",
    about: { title: "Good food. Good company.", description: "Saffron & Stone is a warm place to share a meal. Our kitchen brings fresh ingredients, familiar flavors, and thoughtful details to every table.", photo: "restaurant-hero.jpg" },
    contact: { email: "hello@demo-restaurant.test", address: "Kathmandu, Nepal · demo location", hours: "Sunday–Friday, 11:00–21:00" },
    items: [
      { slug: "house-pasta", name: "The house special", summary: "Pasta with pesto and sun-dried tomato.", price: 850, category: "Main", photo: "restaurant-pasta.jpg" },
      { slug: "garden-plate", name: "Garden plate", summary: "Fresh greens and a bright, seasonal finish.", price: 620, category: "Vegetarian", photo: "restaurant-salad.jpg" },
      { slug: "something-sweet", name: "Something sweet", summary: "Chocolate cake to finish the meal.", price: 390, category: "Dessert", photo: "restaurant-dessert.jpg" },
    ],
    gallery: [{ slug: "our-kitchen", title: "From our kitchen", image: "restaurant-pasta.jpg" }, { slug: "a-place-to-gather", title: "A place to gather", image: "restaurant-hero.jpg" }],
    testimonials: [{ slug: "sample-guest", quote: "A lovely setting for a long conversation and a good meal.", name: "Sample guest", relationship: "Demo testimonial" }],
    notice: { title: "Welcome to our demo restaurant", body: "Explore the sample menu and send a message through the contact form to see how Vinyas works." },
  },
  {
    slug: "demo-clothing-store", email: "clothing-admin@vinyas.com", passwordEnv: "DEMO_CLOTHING_PASSWORD", itemSlug: "products", itemName: "Products",
    about: { title: "Wear what feels like you.", description: "THREAD / FORM brings thoughtful everyday clothing into one easy place. We choose comfortable shapes, versatile layers, and pieces that fit the way you live.", photo: "clothing-hero.jpg" },
    contact: { email: "hello@demo-clothing-store.test", address: "Kathmandu, Nepal · demo location", hours: "Sunday–Friday, 10:00–19:00" },
    items: [
      { slug: "everyday-shirt", name: "Everyday shirt", summary: "A clean essential with a relaxed shape.", price: 2400, category: "Tops", photo: "clothing-shirt.jpg" },
      { slug: "weekend-layers", name: "Weekend layers", summary: "Easy pieces for changing plans.", price: 3800, category: "Layers", photo: "clothing-shirts.jpg" },
      { slug: "soft-knit-layer", name: "Soft knit layer", summary: "A comfortable layer for cooler days.", price: 3200, category: "Knitwear", photo: "clothing-knit.jpg" },
    ],
    gallery: [{ slug: "inside-the-store", title: "Inside the store", image: "clothing-store.jpg" }, { slug: "the-everyday-edit", title: "The everyday edit", image: "clothing-hero.jpg" }],
    testimonials: [{ slug: "sample-shopper", quote: "Easy to wear, easy to make my own.", name: "Sample shopper", relationship: "Demo testimonial" }],
    notice: { title: "Welcome to our demo store", body: "Explore the sample collection and send a message through the contact form to see how Vinyas works." },
  },
];

async function json(response, context) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${context}: HTTP ${response.status} ${body.message || ""}`);
  return body;
}
async function login(site) {
  const password = process.env[site.passwordEnv];
  if (!password) throw new Error(`Set ${site.passwordEnv} before running this script`);
  const body = await json(await fetch(`${api}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: site.email, password }) }), `${site.slug} login`);
  return body.data.accessToken;
}
async function graph(token, query, variables = {}) {
  const body = await json(await fetch(`${api}/graphql`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ query, variables }) }), "GraphQL");
  if (body.errors?.length) throw new Error(body.errors.map(error => error.message).join("; "));
  return body.data;
}
async function upload(token, filename) {
  const form = new FormData();
  form.append("image", new Blob([await readFile(join(photos, filename))], { type: "image/jpeg" }), filename);
  const body = await json(await fetch(`${api}/api/assets`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: form }), `Upload ${filename}`);
  return body.id;
}
async function seed(site) {
  const token = await login(site);
  const viewer = await graph(token, "query { currentTenant { slug } contentTypes { id slug name mode fields { key label type required config } } }");
  if (viewer.currentTenant?.slug !== site.slug) throw new Error(`${site.email} is not in ${site.slug}`);
  const types = new Map(viewer.contentTypes.map(type => [type.slug, type]));
  const definitions = { ...common, [site.itemSlug]: { name: site.itemName, mode: "collection", fields: itemFields } };
  const assets = new Map();
  const imageId = async filename => {
    if (!assets.has(filename)) assets.set(filename, await upload(token, filename));
    return assets.get(filename);
  };
  for (const [slug, definition] of Object.entries(definitions)) {
    if (types.has(slug)) {
      const existing = types.get(slug);
      const missing = definition.fields.filter(field => !existing.fields.some(current => current.key === field.key));
      if (missing.length) {
        const fields = [...existing.fields, ...missing.map(field => ({ ...field, required: false }))];
        const result = await graph(token, "mutation($id:ID!,$name:String!,$fields:[FieldInput!]!){updateContentType(id:$id,name:$name,fields:$fields){id slug name mode fields{key label type required config}}}", { id: existing.id, name: existing.name, fields });
        types.set(slug, result.updateContentType);
        console.log(`${site.slug}: added optional fields to ${slug}: ${missing.map(field => field.key).join(", ")}`);
      }
      continue;
    }
    const result = await graph(token, "mutation($name:String!,$slug:String!,$mode:String!,$fields:[FieldInput!]!){createContentType(name:$name,slug:$slug,mode:$mode,fields:$fields){id slug fields{key}}}", { ...definition, slug });
    types.set(slug, result.createContentType);
    console.log(`${site.slug}: created ${slug} model`);
  }
  const entriesByType = async slug => {
    const type = types.get(slug);
    const result = await graph(token, "query($id:ID!){entries(typeId:$id){id slug draftData publishedData publishedAt version}}", { id: type.id });
    return { type, entries: new Map(result.entries.map(entry => [entry.slug, entry])) };
  };
  async function ensureEntry(typeSlug, slug, makeData) {
    const { type, entries } = await entriesByType(typeSlug);
    const existing = (typeSlug === "about-us" ? entries.get("about-us") : undefined)
      ?? entries.get(slug) ?? (type.mode === "single" ? entries.values().next().value : undefined);
    if (existing) {
      if (typeSlug === "about-us" && String(existing.publishedData?.title || "").trim().toLowerCase() === "about us" && !existing.publishedData?.description && !existing.publishedData?.photo) {
        const data = await makeData();
        const saved = await graph(token, "mutation($id:ID!,$data:JSON!,$version:Int!){saveDraft(id:$id,data:$data,expectedVersion:$version){id version}}", { id: existing.id, data, version: existing.version });
        await graph(token, "mutation($id:ID!,$version:Int!){publishEntry(id:$id,expectedVersion:$version){id}}", { id: existing.id, version: saved.saveDraft.version });
        console.log(`${site.slug}: completed placeholder ${typeSlug}/${existing.slug}`);
      } else console.log(`${site.slug}: kept existing ${typeSlug}/${existing.slug}`);
      return;
    }
    const data = await makeData();
    const missing = Object.keys(data).filter(key => !type.fields.some(field => field.key === key));
    if (missing.length) throw new Error(`${site.slug}/${typeSlug} is missing fields: ${missing.join(", ")}`);
    const created = await graph(token, "mutation($typeId:ID!,$slug:String!,$data:JSON!){createEntry(typeId:$typeId,slug:$slug,data:$data){id version}}", { typeId: type.id, slug, data });
    await graph(token, "mutation($id:ID!,$version:Int!){publishEntry(id:$id,expectedVersion:$version){id}}", { id: created.createEntry.id, version: created.createEntry.version });
    console.log(`${site.slug}: published ${typeSlug}/${slug}`);
  }
  await ensureEntry("about-us", "default", async () => ({ title: site.about.title, description: site.about.description, photo: await imageId(site.about.photo) }));
  // An older clothing demo used a collection and an "about-us" entry. Keep that
  // editor-owned entry; remove only the duplicate sample entry from this script.
  const aboutEntries = (await entriesByType("about-us")).entries;
  const duplicate = aboutEntries.get("default");
  if (aboutEntries.has("about-us") && duplicate?.publishedData?.title === site.about.title && duplicate.publishedData.description === site.about.description) {
    const unpublished = await graph(token, "mutation($id:ID!,$version:Int!){unpublishEntry(id:$id,expectedVersion:$version){version}}", { id: duplicate.id, version: duplicate.version });
    await graph(token, "mutation($id:ID!,$version:Int!){deleteEntry(id:$id,expectedVersion:$version)}", { id: duplicate.id, version: unpublished.unpublishEntry.version });
    console.log(`${site.slug}: removed duplicate sample about-us/default`);
  }
  await ensureEntry("contact-info", "default", async () => site.contact);
  for (const [index, item] of site.items.entries()) await ensureEntry(site.itemSlug, item.slug, async () => ({ name: item.name, summary: item.summary, price: item.price, currency: "NPR", category: item.category, photo: await imageId(item.photo), displayOrder: index + 1 }));
  for (const [index, item] of site.gallery.entries()) await ensureEntry("gallery", item.slug, async () => ({ title: item.title, image: await imageId(item.image), caption: "Demo photo", displayOrder: index + 1 }));
  for (const [index, item] of site.testimonials.entries()) await ensureEntry("testimonials", item.slug, async () => ({ quote: item.quote, name: item.name, relationship: item.relationship, displayOrder: index + 1 }));
  const notices = await graph(token, "query { notices(limit:20) { items { id publishedAt } } }");
  if (!notices.notices.items.length) {
    const result = await graph(token, "mutation($data:NoticeDataInput!){createNotice(data:$data){id version}}", { data: site.notice });
    await graph(token, "mutation($id:ID!,$version:Int!){publishNotice(id:$id,expectedVersion:$version){id}}", { id: result.createNotice.id, version: result.createNotice.version });
    console.log(`${site.slug}: published welcome notice`);
  }
}

for (const site of sites) await seed(site);
