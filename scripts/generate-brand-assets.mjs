import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mobile = path.resolve(root, "../vyomnix-cms-mobile-app/assets/images");
const webOnly = process.argv.includes("--web-only");
const mobileOnly = process.argv.includes("--mobile-only");
if (webOnly && mobileOnly) throw new Error("Choose either --web-only or --mobile-only.");
const brand = path.join(root, "public/brand");
const icon = await readFile(path.join(brand, "icon.svg"));
const mark = await readFile(path.join(brand, "mark.svg"));
const monochrome = await readFile(path.join(brand, "monochrome.svg"));
const iconSource = icon.toString();
const mobileIconSource = iconSource.replace('<rect x="32" y="32" width="448" height="448" rx="100" fill="url(#tile)"/>', '<rect width="512" height="512" fill="url(#tile)"/>');
if (mobileIconSource === iconSource) throw new Error("Vinyas icon background changed; update the opaque mobile icon rendering.");
const mobileIcon = Buffer.from(mobileIconSource);
const adaptiveBackground = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="432" height="432"><defs><linearGradient id="blue" x2="1" y2="1"><stop stop-color="#3190ff"/><stop offset=".5" stop-color="#176ce5"/><stop offset="1" stop-color="#1455c7"/></linearGradient></defs><rect width="432" height="432" fill="url(#blue)"/></svg>`);

if (!webOnly) await mkdir(mobile, { recursive: true });
async function render(svg, size, destination) {
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(destination);
}

async function mobileMark(svg, canvasSize, markWidth, background, destination) {
  const trimmed = await sharp(svg, { density: 300 }).trim().resize({ width: markWidth }).png().toBuffer();
  const { width, height } = await sharp(trimmed).metadata();
  const canvas = sharp({ create: { width: canvasSize, height: canvasSize, channels: 4, background } });
  await canvas.composite([{ input: trimmed, left: Math.round((canvasSize - width) / 2), top: Math.round((canvasSize - height) / 2) }]).png().toFile(destination);
}

await Promise.all([
  ...(!mobileOnly ? [
    render(icon, 512, path.join(root, "src/app/icon.png")),
    render(icon, 180, path.join(root, "src/app/apple-icon.png")),
  ] : []),
  ...(!webOnly ? [
    render(mobileIcon, 1024, path.join(mobile, "icon.png")),
    render(icon, 512, path.join(mobile, "splash-icon.png")),
    render(adaptiveBackground, 432, path.join(mobile, "android-icon-background.png")),
    mobileMark(mark, 432, 186, "#00000000", path.join(mobile, "android-icon-foreground.png")),
    mobileMark(monochrome, 432, 186, "#00000000", path.join(mobile, "android-icon-monochrome.png")),
    mobileMark(monochrome, 432, 252, "#00000000", path.join(mobile, "notification-icon.png")),
    render(icon, 48, path.join(mobile, "favicon.png")),
  ] : []),
]);

if (!mobileOnly) {
// ICO supports PNG-encoded entries. Include the sizes browsers request most often.
const icoSizes = [16, 32, 48];
const entries = await Promise.all(icoSizes.map(size => sharp(icon, { density: 300 }).resize(size, size).png().toBuffer()));
const header = Buffer.alloc(6 + entries.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);
let offset = header.length;
for (let index = 0; index < entries.length; index++) {
  const size = icoSizes[index];
  const entry = entries[index];
  const row = 6 + index * 16;
  header[row] = size;
  header[row + 1] = size;
  header.writeUInt16LE(1, row + 4);
  header.writeUInt16LE(32, row + 6);
  header.writeUInt32LE(entry.length, row + 8);
  header.writeUInt32LE(offset, row + 12);
  offset += entry.length;
}
await writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...entries]));

const iconData = icon.toString("base64");
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#176ce5"/><stop offset="1" stop-color="#1048ad"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="-70" r="400" fill="#25b9f1" opacity=".09"/>
  <circle cx="80" cy="690" r="320" fill="#25b9f1" opacity=".07"/>
  <image href="data:image/svg+xml;base64,${iconData}" x="90" y="105" width="300" height="300"/>
  <text x="426" y="254" fill="#ffffff" font-family="Arial,Helvetica,sans-serif" font-size="88" font-weight="700" letter-spacing="-4">Vinyas</text>
  <text x="431" y="322" fill="#a6edff" font-family="Arial,Helvetica,sans-serif" font-size="34" font-weight="700" letter-spacing="7">CMS BY VYOMNIX</text>
  <text x="100" y="500" fill="#d2e6f5" font-family="Arial,Helvetica,sans-serif" font-size="31">One CMS. Many expressions.</text>
</svg>`;
await sharp(Buffer.from(social)).png().toFile(path.join(root, "src/app/opengraph-image.png"));
}
console.log(`Generated Vinyas ${webOnly ? "web" : mobileOnly ? "mobile" : "web and mobile"} brand assets.`);
