"use client";

import { FormEvent, useState } from "react";
import styles from "./demo-school.module.css";

type FormValues = { name: string; email: string; phone: string; subject: string; message: string; website: string };
const empty: FormValues = { name: "", email: "", phone: "", subject: "Admissions Enquiry", message: "", website: "" };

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
      const response = await fetch("/public/contacts", {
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
        <label>Full Name * <input autoComplete="name" required minLength={2} maxLength={120} value={values.name} onChange={event => update("name", event.target.value)} placeholder="Your full name" /></label>
        <label>Email Address <input autoComplete="email" type="email" maxLength={254} value={values.email} onChange={event => update("email", event.target.value)} placeholder="parent@example.com" /></label>
        <label>Phone Number <input autoComplete="tel" type="tel" maxLength={30} value={values.phone} onChange={event => update("phone", event.target.value)} placeholder="Your phone number" /></label>
        <label>Subject <select value={values.subject} onChange={event => update("subject", event.target.value)}><option>Admissions Enquiry</option><option>Campus Tour</option><option>Programs & Academics</option><option>General Enquiry</option></select></label>
      </div>
      <label>Message * <textarea required minLength={2} maxLength={5000} rows={3} value={values.message} onChange={event => update("message", event.target.value)} placeholder="Tell us how we can help..." /></label>
      <div className={styles.honeypot} aria-hidden="true"><label>Website <input tabIndex={-1} autoComplete="off" value={values.website} onChange={event => update("website", event.target.value)} /></label></div>
      {feedback && <p role={sent ? "status" : "alert"} className={sent ? styles.success : styles.error}>{feedback}</p>}
      <button className={styles.submit} type="submit" disabled={busy}>{busy ? "Sending..." : "Send Message"}<span aria-hidden="true">➤</span></button>
    </form>
  );
}

export function UpdatesForm() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setSent(false);
    setFeedback("");
    try {
      const response = await fetch("/public/contacts", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenantSlug: "demo-school", name: "School updates request", email: String(fields.get("email")), subject: "School updates", message: "Please contact me about receiving school news and updates.", website: String(fields.get("website") ?? "") }),
      });
      if (!response.ok) throw new Error("Your request could not be sent. Please try again.");
      setSent(true);
      setFeedback("Your request has been sent to the school team.");
      form.reset();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Could not send your request.");
    } finally { setBusy(false); }
  }

  return <form className={styles.updatesForm} onSubmit={submit}>
    <div><label className={styles.srOnly} htmlFor="school-updates-email">Email for school updates</label><input id="school-updates-email" type="email" name="email" required maxLength={254} autoComplete="email" placeholder="Parent email for updates" /><button type="submit" disabled={busy}>{busy ? "Sending…" : "Join"}</button></div>
    <div className={styles.honeypot} aria-hidden="true"><label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {feedback && <p role={sent ? "status" : "alert"}>{feedback}</p>}
  </form>;
}
