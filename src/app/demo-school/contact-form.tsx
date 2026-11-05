"use client";

import { FormEvent, useState } from "react";
import { env } from "@/config/env";
import styles from "./demo-school.module.css";

type FormValues = { name: string; email: string; phone: string; subject: string; message: string; website: string };
const empty: FormValues = { name: "", email: "", phone: "", subject: "", message: "", website: "" };

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(empty);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);
  const update = (field: keyof FormValues, value: string) => setValues(current => ({ ...current, [field]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setSent(false);
    if (!values.email.trim() && !values.phone.trim()) { setFeedback("Add an email address or phone number so we can reply."); return; }
    setBusy(true);
    try {
      const response = await fetch(`${env.apiUrl}/public/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenantSlug: "demo-school", ...values }),
      });
      if (!response.ok) throw new Error("We could not send your message. Please check the details and try again.");
      setValues(empty);
      setSent(true);
      setFeedback("Thank you. Your message has been sent to the school team.");
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Could not send your message.");
    } finally { setBusy(false); }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.formGrid}>
        <label>Your name <input required minLength={2} maxLength={120} value={values.name} onChange={event => update("name", event.target.value)} placeholder="Your full name" /></label>
        <label>Email <input type="email" value={values.email} onChange={event => update("email", event.target.value)} placeholder="you@example.com" /></label>
        <label>Phone <input type="tel" maxLength={30} value={values.phone} onChange={event => update("phone", event.target.value)} placeholder="Optional if email is given" /></label>
        <label>Subject <input maxLength={160} value={values.subject} onChange={event => update("subject", event.target.value)} placeholder="How can we help?" /></label>
      </div>
      <label>Message <textarea required minLength={2} maxLength={5000} rows={5} value={values.message} onChange={event => update("message", event.target.value)} placeholder="Write your question here..." /></label>
      <div className={styles.honeypot} aria-hidden="true"><label>Website <input tabIndex={-1} autoComplete="off" value={values.website} onChange={event => update("website", event.target.value)} /></label></div>
      {feedback && <p role={sent ? "status" : "alert"} className={sent ? styles.success : styles.error}>{feedback}</p>}
      <button className={styles.submit} type="submit" disabled={busy}>{busy ? "Sending..." : "Send message"}<span aria-hidden="true">↗</span></button>
    </form>
  );
}
