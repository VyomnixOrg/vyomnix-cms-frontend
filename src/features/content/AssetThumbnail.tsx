"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/common/services/apiClient";

export function AssetThumbnail({ id, alt }: { id: string; alt: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let active = true; let objectUrl: string | null = null;
    apiClient.get(`/assets/${id}/file`, { responseType: "blob" }).then(response => {
      objectUrl = URL.createObjectURL(response.data);
      if (active) setUrl(objectUrl); else URL.revokeObjectURL(objectUrl);
    }).catch(() => { if (active) setUrl(null); });
    return () => { active = false; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [id]);
  return url ? <span role="img" aria-label={alt} className="inline-block size-20 rounded border bg-cover bg-center" style={{ backgroundImage: `url(${url})` }} /> : <span className="inline-flex size-20 items-center justify-center rounded border text-xs">Image</span>;
}
