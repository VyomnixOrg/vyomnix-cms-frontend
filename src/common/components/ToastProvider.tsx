"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";

type Tone = "success" | "error" | "info";
type Toast = { id: number; message: string; tone: Tone };
type ToastApi = { showToast: (message: string, tone?: Tone) => void };
const ToastContext = createContext<ToastApi | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context.showToast;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts(current => current.filter(toast => toast.id !== id));
  }, []);
  const showToast = useCallback((message: string, tone: Tone = "success") => {
    const id = ++nextId.current;
    setToasts(current => [...current.slice(-2), { id, message, tone }]);
    timers.current.set(id, setTimeout(() => dismiss(id), tone === "error" ? 6500 : 4200));
  }, [dismiss]);
  useEffect(() => () => { for (const timer of timers.current.values()) clearTimeout(timer); timers.current.clear(); }, []);
  const value = useMemo(() => ({ showToast }), [showToast]);
  return <ToastContext.Provider value={value}>{children}
    <div className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-end gap-3 sm:inset-x-auto sm:right-5 sm:w-[min(380px,calc(100vw-40px))]" aria-live="polite" aria-relevant="additions">
      {toasts.map(toast => <div key={toast.id} role={toast.tone === "error" ? "alert" : "status"} className={`pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 shadow-[0_12px_36px_rgba(14,39,81,.16)] ${toast.tone === "error" ? "border-red-200" : toast.tone === "info" ? "border-blue-200" : "border-emerald-200"}`}>
        {toast.tone === "error" ? <CircleAlert className="mt-0.5 size-5 shrink-0 text-red-600" /> : toast.tone === "info" ? <Info className="mt-0.5 size-5 shrink-0 text-blue-600" /> : <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />}
        <span className="min-w-0 flex-1 leading-5">{toast.message}</span>
        <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(toast.id)} className="rounded p-0.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"><X className="size-4" /></button>
      </div>)}
    </div>
  </ToastContext.Provider>;
}
