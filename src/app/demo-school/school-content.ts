export type PublishedEntry = { data: Record<string, unknown>; publishedAt: string };
export type SchoolNotice = { id: string; title: string; body: string; imageUrl: string | null; publishedAt: string };
export type SchoolEvent = { title: string; date: string; time: string; location: string; description: string; photo: string | null };
export type GalleryPhoto = { title: string; image: string; caption: string; category: string };
export type ParentStory = { name: string; quote: string; relationship: string; photo: string | null };

export const asset = (filename: string) => `/demo-school/${filename}`;
export const images = {
  hero: asset("043b895c794de5f8.webp"),
  campus: asset("campus.webp"),
  earlyYears: asset("40282404dc790c1f.webp"),
  primary: asset("a3e31007de40cfdc.webp"),
  secondary: asset("e24d9f566de73b04.webp"),
  senior: asset("8a728532d32c45ff.webp"),
  sports: asset("7fb6a8ef3116cc62.webp"),
  library: asset("ba3e5f315ccd8a91.webp"),
};

export function text(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

// CMS images are served through the existing same-origin public asset proxy.
export function publicImage(value: unknown) {
  return typeof value === "string" && /^\/public\/assets\/[a-f\d]{24}$/.test(value) ? value : null;
}

export function ordered(items: PublishedEntry[]) {
  return [...items].sort((a, b) => Number(a.data.displayOrder ?? 999) - Number(b.data.displayOrder ?? 999));
}

export function upcomingEvents(items: PublishedEntry[], now = new Date()): SchoolEvent[] {
  const dateParts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const today = `${dateParts.find(part => part.type === "year")?.value}-${dateParts.find(part => part.type === "month")?.value}-${dateParts.find(part => part.type === "day")?.value}`;
  return items.map(({ data }) => ({ title: text(data.title), date: text(data.date).slice(0, 10), time: text(data.time),
    location: text(data.location), description: text(data.description), photo: publicImage(data.photo) }))
    .filter(event => event.title && /^\d{4}-\d{2}-\d{2}$/.test(event.date) && event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title)).slice(0, 4);
}

const sample = (data: Record<string, unknown>): PublishedEntry => ({ data, publishedAt: "2026-01-01T00:00:00Z" });
export function sampleEvents(now = new Date()): PublishedEntry[] {
  const dateAfter = (days: number) => new Date(now.getTime() + days * 86_400_000).toISOString().slice(0, 10);
  return [
    sample({ title: "Open House & School Walk", date: dateAfter(21), time: "9:30 AM – 12:30 PM", location: "Main Courtyard", description: "Meet our teachers, tour the classrooms, and explore student projects." }),
    sample({ title: "Science & Nature Exhibition", date: dateAfter(42), time: "10:00 AM – 3:00 PM", location: "Discovery Hall", description: "Student-led exhibits in science, robotics, and campus ecology." }),
  ];
}

// These samples are only used when the public CMS API cannot be reached.
// A successfully loaded, empty collection stays empty after editors unpublish it.
export const samplePrograms = [
  sample({ name: "Early Years", summary: "Play-based discovery, sensory exploration, and joyful early literacy.", age: "Ages 3–6" }),
  sample({ name: "Primary", summary: "Strong foundations in math, languages, environmental science, and arts.", age: "Grades 1–5" }),
  sample({ name: "Secondary", summary: "Analytical inquiry, laboratory sciences, debate, and collaborative projects.", age: "Grades 6–10" }),
  sample({ name: "+2 Level", summary: "Focused Science, Commerce, and Humanities streams for university readiness.", age: "Grades 11–12" }),
];
export const sampleGallery: GalleryPhoto[] = [
  { title: "Sports & Fitness", image: images.sports, caption: "Room to run, play, and grow together.", category: "Sports & Fitness" },
  { title: "Arts & Culture", image: images.primary, caption: "A space for imagination and creative discovery.", category: "Arts & Culture" },
  { title: "Science labs", image: images.senior, caption: "Learning through hands-on exploration.", category: "Facilities" },
  { title: "School Library", image: images.library, caption: "Find your next idea, one book at a time.", category: "Facilities" },
  { title: "Play Zone", image: images.earlyYears, caption: "Every day brings a new discovery.", category: "Facilities" },
];
export const sampleStories: ParentStory[] = [{
  name: "Parent Name", relationship: "Parent of Grade 4 Student", photo: null,
  quote: "Our daughter looks forward to every morning at Demo School. The teachers know how she learns and encourage her curiosity.",
}];
export const sampleFaq = [
  sample({ question: "What age groups and grades does Demo School offer?", answer: "We offer a continuous learning journey from Early Years (ages 3–6) through Primary, Secondary, and +2 Programs (Grades 11–12)." }),
  sample({ question: "How can we book a campus tour?", answer: "Send an enquiry using the form below. Our admissions team will help you arrange a visit." }),
  sample({ question: "Are school transport and after-school clubs available?", answer: "Please contact the school team for current transport routes and after-school activities." }),
];
export const sampleNotices: SchoolNotice[] = [
  { id: "sample-admissions", title: "2026–27 Admissions Prospectus & Tour Dates", body: "Discover our programs and meet the admissions team. Send an enquiry to request the prospectus or arrange a campus tour.", publishedAt: "2026-12-12T00:00:00Z", imageUrl: null },
  { id: "sample-conference", title: "Winter Term Parent–Teacher Conference Schedule", body: "Contact your class teacher for the latest conference schedule and to arrange a time to discuss your child's progress.", publishedAt: "2026-12-08T00:00:00Z", imageUrl: null },
  { id: "sample-labs", title: "Updated +2 Science & Commerce Lab Timetables", body: "Students can request the current laboratory timetable from their program coordinator.", publishedAt: "2026-12-05T00:00:00Z", imageUrl: null },
];
