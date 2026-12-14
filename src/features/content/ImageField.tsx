"use client";

import { useRef, useState } from "react";
import { AssetThumbnail } from "./AssetThumbnail";
import type { Asset } from "./api";
import { useToast } from "@/common/components/ToastProvider";

const acceptedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
const maxBytes = 10 * 1024 * 1024;

export function ImageField({ label, value, multiple = false, assets, onChange, onUpload, onUploadingChange, disabled = false }: {
  label: string;
  value: string | string[] | null;
  multiple?: boolean;
  assets: Asset[];
  onChange: (value: string | string[] | null) => void;
  onUpload: (file: File) => Promise<Asset>;
  onUploadingChange?: (uploading: boolean) => void;
  disabled?: boolean;
}) {
  const showToast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [showLibrary, setShowLibrary] = useState(false);
  const ids = (multiple ? (Array.isArray(value) ? value : []) : typeof value === "string" ? [value] : []).filter(Boolean);

  async function pick(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const selected = Array.from(files);
    if (selected.some(file => !acceptedTypes.has(file.type))) { const message = "Use a JPEG, PNG, WebP, GIF, or AVIF image."; setError(message); showToast(message, "error"); if (input.current) input.current.value = ""; return; }
    if (selected.some(file => file.size > maxBytes)) { const message = "Each image must be 10 MB or smaller."; setError(message); showToast(message, "error"); if (input.current) input.current.value = ""; return; }
    setUploading(true); onUploadingChange?.(true);
    try {
      const uploaded: string[] = [];
      for (const file of selected) uploaded.push((await onUpload(file)).id);
      onChange(multiple ? [...new Set([...ids, ...uploaded])] : uploaded.at(-1) ?? null);
      showToast(uploaded.length === 1 ? "Image uploaded. Save or publish to use it." : `${uploaded.length} images uploaded. Save or publish to use them.`);
    } catch (problem) { const message = problem instanceof Error ? problem.message : "Upload failed. Try again."; setError(message); showToast(message, "error"); }
    finally { setUploading(false); onUploadingChange?.(false); if (input.current) input.current.value = ""; }
  }

  return <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
    <div><p className="text-sm font-medium">{label}</p><p className="text-xs text-muted-foreground">JPEG, PNG, WebP, GIF, or AVIF · up to 10 MB each</p></div>
    {ids.length ? <div className="flex flex-wrap gap-3">{ids.map(id => <div key={id} className="flex w-28 flex-col gap-1 rounded-lg border bg-background p-2"><AssetThumbnail id={id} alt={assets.find(asset => asset.id === id)?.originalName ?? label} /><span className="truncate text-xs text-muted-foreground">{assets.find(asset => asset.id === id)?.originalName ?? "Selected image"}</span><button type="button" className="text-left text-xs font-semibold text-destructive hover:underline" disabled={disabled || uploading} onClick={() => onChange(multiple ? ids.filter(item => item !== id) : null)}>Remove</button></div>)}</div> : <p className="rounded-lg border border-dashed bg-background px-4 py-5 text-center text-sm text-muted-foreground">No image selected yet</p>}
    <div className="flex flex-wrap gap-2"><label className={`inline-flex cursor-pointer items-center rounded-md border border-blue-700 bg-blue-800 px-3 py-2 text-sm font-semibold text-white ${disabled || uploading ? "pointer-events-none opacity-50" : "hover:bg-blue-700"}`}>{uploading ? "Uploading…" : multiple ? "Upload images" : "Upload image"}<input ref={input} type="file" className="sr-only" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" multiple={multiple} disabled={disabled || uploading} onChange={event => { void pick(event.target.files); }} aria-label={`Upload ${label}`} /></label><button type="button" className="rounded-md border bg-background px-3 py-2 text-sm font-medium hover:bg-muted" disabled={disabled || uploading} onClick={() => setShowLibrary(open => !open)}>{showLibrary ? "Hide library" : `Choose existing (${assets.length})`}</button></div>
    {showLibrary && <div className="max-h-72 overflow-y-auto rounded-lg border bg-background p-3">{assets.length ? <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{assets.map(asset => <button type="button" key={asset.id} disabled={disabled || uploading} className={`flex flex-col items-center gap-2 rounded-lg border p-2 text-center text-xs hover:border-blue-700 ${ids.includes(asset.id) ? "border-blue-700 bg-blue-50" : ""}`} onClick={() => { onChange(multiple ? [...new Set([...ids, asset.id])] : asset.id); if (!multiple) setShowLibrary(false); }}><AssetThumbnail id={asset.id} alt={asset.originalName} /><span className="w-full truncate">{asset.originalName}</span></button>)}</div> : <p className="text-sm text-muted-foreground">No images uploaded yet. Use Upload image to add one.</p>}</div>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </div>;
}
