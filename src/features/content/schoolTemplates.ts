import type { ContentType, Field } from "./api";

export type SchoolTemplate = Omit<ContentType, "id"> & { description: string; entryLabel: string; icon: string };

export const schoolTemplates: SchoolTemplate[] = [
  { name: "Site profile", slug: "site-profile", mode: "single", description: "Your public name, logo, location, phone, and email across the website.", entryLabel: "site profile", icon: "◈", fields: [
    { key: "name", label: "Public name", type: "text", required: true },
    { key: "profileImage", label: "Logo or profile image", type: "image", required: false },
    { key: "email", label: "Public email", type: "text", required: false },
    { key: "phone", label: "Phone number", type: "text", required: false },
    { key: "address", label: "Location or address", type: "longText", required: false },
    { key: "hours", label: "Opening hours", type: "text", required: false },
  ] },
  { name: "About us", slug: "about-us", mode: "single", description: "The introduction and main image on the school website.", entryLabel: "about page", icon: "✦", fields: [
    { key: "title", label: "Main headline", type: "text", required: true },
    { key: "description", label: "School introduction", type: "longText", required: false },
    { key: "photo", label: "School image", type: "image", required: false },
  ] },
  { name: "Message from the head", slug: "head-message", mode: "single", description: "A personal welcome from the principal or head of the organization.", entryLabel: "head's message", icon: "✍", fields: [
    { key: "name", label: "Head's name", type: "text", required: true },
    { key: "role", label: "Role or title", type: "text", required: false },
    { key: "message", label: "Message", type: "longText", required: true },
    { key: "photo", label: "Portrait", type: "image", required: false },
  ] },
  { name: "Staff", slug: "staff", mode: "collection", description: "Profiles for teachers, leaders, and other team members.", entryLabel: "staff member", icon: "◉", fields: [
    { key: "name", label: "Full name", type: "text", required: true },
    { key: "role", label: "Job title", type: "text", required: true },
    { key: "bio", label: "Short biography", type: "longText", required: false },
    { key: "photo", label: "Portrait", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Testimonials", slug: "testimonials", mode: "collection", description: "Quotes from parents, students, alumni, or clients.", entryLabel: "testimonial", icon: "❝", fields: [
    { key: "quote", label: "Quote", type: "longText", required: true },
    { key: "name", label: "Person's name", type: "text", required: true },
    { key: "relationship", label: "Relationship", type: "text", required: false },
    { key: "photo", label: "Photo", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Contact details", slug: "contact-info", mode: "single", description: "Public phone, email, address, and opening hours.", entryLabel: "contact details", icon: "↗", fields: [
    { key: "email", label: "Public email", type: "text", required: true },
    { key: "phone", label: "Phone", type: "text", required: false },
    { key: "address", label: "Address", type: "longText", required: false },
    { key: "hours", label: "Opening hours", type: "text", required: false },
  ] },
  { name: "Programs & services", slug: "programs", mode: "collection", description: "What you offer, from courses and admissions to services or products.", entryLabel: "program", icon: "▦", fields: [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "summary", label: "Description", type: "longText", required: true },
    { key: "photo", label: "Image", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Upcoming events", slug: "events", mode: "collection", description: "School open days, performances, exhibitions, and other dated events.", entryLabel: "event", icon: "◷", fields: [
    { key: "title", label: "Event title", type: "text", required: true },
    { key: "date", label: "Event date", type: "date", required: true },
    { key: "time", label: "Time", type: "text", required: false },
    { key: "location", label: "Location", type: "text", required: false },
    { key: "description", label: "Description", type: "longText", required: false },
    { key: "photo", label: "Event image", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Frequently asked questions", slug: "faq", mode: "collection", description: "Clear answers to the questions visitors ask most often.", entryLabel: "question", icon: "?", fields: [
    { key: "question", label: "Question", type: "text", required: true },
    { key: "answer", label: "Answer", type: "longText", required: true },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Gallery", slug: "gallery", mode: "collection", description: "A photo gallery of your place, people, and events.", entryLabel: "photo", icon: "▧", fields: [
    { key: "title", label: "Photo title", type: "text", required: true },
    { key: "image", label: "Photo", type: "image", required: true },
    { key: "caption", label: "Caption", type: "text", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Chefs", slug: "chefs", mode: "collection", description: "The restaurant’s culinary team and their stories.", entryLabel: "chef", icon: "◉", fields: [
    { key: "name", label: "Full name", type: "text", required: true },
    { key: "role", label: "Culinary role", type: "text", required: true },
    { key: "bio", label: "Biography", type: "longText", required: false },
    { key: "photo", label: "Portrait", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Menu items", slug: "menu-items", mode: "collection", description: "Restaurant dishes and drinks, with prices and photos.", entryLabel: "menu item", icon: "◍", fields: [
    { key: "name", label: "Item name", type: "text", required: true },
    { key: "summary", label: "Description", type: "longText", required: true },
    { key: "price", label: "Price", type: "number", required: true },
    { key: "currency", label: "Currency code", type: "text", required: false },
    { key: "category", label: "Category", type: "text", required: false },
    { key: "photo", label: "Photo", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
  { name: "Products", slug: "products", mode: "collection", description: "Clothing and store products, with prices and photos.", entryLabel: "product", icon: "◇", fields: [
    { key: "name", label: "Product name", type: "text", required: true },
    { key: "summary", label: "Description", type: "longText", required: true },
    { key: "price", label: "Price", type: "number", required: true },
    { key: "currency", label: "Currency code", type: "text", required: false },
    { key: "category", label: "Category", type: "text", required: false },
    { key: "photo", label: "Product photo", type: "image", required: false },
    { key: "displayOrder", label: "Display order", type: "number", required: false },
  ] },
];

export const templateForSlug = (slug: string) => schoolTemplates.find(template => template.slug === slug);
export const slugFromText = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
export const missingOptionalFields = (type: ContentType, template: SchoolTemplate): Field[] => [
  ...type.fields,
  ...template.fields.filter(field => !type.fields.some(existing => existing.key === field.key)).map(field => ({ ...field, required: false })),
];
