"use client";

import { useState, type FormEvent } from "react";
import styles from "./demo-sites.module.css";

export function ContactForm({ tenantSlug, className = "", heading = "Send us a message", subject = "Website enquiry", defaultMessage = "" }: { tenantSlug: string; className?: string; heading?: string; subject?: string; defaultMessage?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setFeedback(""); setSent(false);
    if (!email.trim() && !phone.trim()) { setFeedback("Add an email or phone number so we can reply."); return; }
    setBusy(true);
    try {
      const response = await fetch("/public/contacts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tenantSlug, name, email, phone, message, website, subject }) });
      if (!response.ok) throw new Error("Could not send your message. Please try again.");
      setName(""); setEmail(""); setPhone(""); setMessage(""); setWebsite(""); setSent(true); setFeedback("Message sent. Thank you for getting in touch.");
    } catch (error) { setFeedback(error instanceof Error ? error.message : "Could not send your message."); }
    finally { setBusy(false); }
  }
  return <form className={`${styles.form} ${className}`} onSubmit={submit}><h3>{heading}</h3><div className={styles.formRow}><label>Your name<input autoComplete="name" required minLength={2} maxLength={120} value={name} onChange={event => setName(event.target.value)} /></label><label>Email<input autoComplete="email" type="email" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label></div><label>Phone<input autoComplete="tel" type="tel" maxLength={30} value={phone} onChange={event => setPhone(event.target.value)} /></label><label>Message<textarea required minLength={2} maxLength={5000} rows={5} value={message} onChange={event => setMessage(event.target.value)} /></label><div className={styles.honeypot} aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label></div>{feedback && <p role={sent ? "status" : "alert"} className={sent ? styles.formSuccess : styles.formError}>{feedback}</p>}<button type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"} <span>↗</span></button></form>;
}
