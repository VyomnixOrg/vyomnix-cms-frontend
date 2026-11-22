export function slugFromText(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/g, "");
}

export function fieldKeyFromLabel(value: string) {
  const words = value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
  const [first, ...rest] = words;
  if (!first) return "";
  const key = first.toLowerCase() + rest.map(word => word[0].toUpperCase() + word.slice(1).toLowerCase()).join("");
  return /^[a-z]/.test(key) ? key : "";
}
