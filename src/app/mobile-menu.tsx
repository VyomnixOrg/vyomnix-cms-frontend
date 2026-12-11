"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./home.module.css";

export function MobileMenu({ navigation }: { navigation: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <div className={styles.mobileNavigation}><button type="button" className={styles.menuButton} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="vinyas-mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X size={21} /> : <Menu size={21} />}<span>{open ? "Close" : "Menu"}</span></button>{open && <nav id="vinyas-mobile-navigation" aria-label="Mobile navigation" className={styles.mobilePanel}>{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></a>)}<Link href="/privacy" onClick={() => setOpen(false)}>Privacy policy <ArrowUpRight size={16} /></Link><Link href="/login" className={styles.mobilePanelCta} onClick={() => setOpen(false)}>Open workspace <ArrowUpRight size={18} /></Link></nav>}</div>;
}
