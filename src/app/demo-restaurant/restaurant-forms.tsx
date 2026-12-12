"use client";

import { useState, type FormEvent } from "react";
import { Minus, Plus } from "lucide-react";
import styles from "./restaurant.module.css";

const localToday = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

async function sendRequest(payload: Record<string, string>) {
  const response = await fetch("/public/contacts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, tenantSlug: "demo-restaurant" }) });
  if (!response.ok) throw new Error("We couldn’t send your request. Your details are still here; please try again.");
}

export function ReservationForm({ earliestDate }: { earliestDate: string }) {
  const [guests, setGuests] = useState(2);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    setFeedback(""); setSent(false);
    if (value("date") < localToday()) { setFeedback("Please choose today or a future date."); return; }
    setBusy(true);
    try {
      await sendRequest({ name: value("name"), email: value("email"), phone: value("phone"), website: value("website"), subject: "Table reservation request", message: `Table reservation request\nDate: ${value("date")}\nTime: ${value("time")} (venue local time)\nGuests: ${guests}\nSpecial requests: ${value("requests") || "None"}` });
      form.reset(); setGuests(2); setSent(true); setFeedback("Reservation request sent. Our team will contact you to confirm availability and your table.");
    } catch (error) { setFeedback(error instanceof Error ? error.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <form className={styles.bookingForm} onSubmit={submit} aria-label="Request a table">
    <div className={styles.formTwo}><label>Full name *<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="e.g. Priya Maharjan" /></label><label>Email address *<input name="email" autoComplete="email" type="email" required maxLength={254} placeholder="you@example.com" /></label></div>
    <div className={styles.formThree}><label>Phone number *<input name="phone" autoComplete="tel" type="tel" required maxLength={30} placeholder="+977 98…" /></label><label>Date *<input name="date" type="date" required min={earliestDate} /></label><label>Time *<select name="time" defaultValue="19:00" required><option value="12:00">12:00 PM (Lunch)</option><option value="13:00">1:00 PM (Lunch)</option><option value="14:00">2:00 PM (Lunch)</option><option value="18:00">6:00 PM (Dinner)</option><option value="19:00">7:00 PM (Dinner)</option><option value="20:00">8:00 PM (Dinner)</option><option value="21:00">9:00 PM (Dinner)</option></select></label></div>
    <div><span className={styles.fieldLabel} id="guest-label">Number of guests</span><div className={styles.guestCounter} role="group" aria-labelledby="guest-label"><button type="button" aria-label="Remove a guest" disabled={guests <= 1 || busy} onClick={() => setGuests(value => value - 1)}><Minus size={14} /></button><output aria-live="polite">{guests} {guests === 1 ? "Guest" : "Guests"}</output><button type="button" aria-label="Add a guest" disabled={guests >= 12 || busy} onClick={() => setGuests(value => value + 1)}><Plus size={14} /></button></div></div>
    <label>Special requests (optional)<textarea name="requests" rows={3} maxLength={4000} placeholder="Dietary preferences, anniversary note, or seating preference…" /></label>
    <div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" maxLength={200} /></label></div>
    {feedback && <p role={sent ? "status" : "alert"} className={sent ? styles.success : styles.error}>{feedback}</p>}
    <button type="submit" className={styles.primaryButton} disabled={busy}>{busy ? "Sending request…" : "Request a Reservation"}</button><p className={styles.formNote}>Your table is reserved once our team confirms availability.</p>
  </form>;
}

export function SeasonalNotes() {
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; const fields = new FormData(form);
    setBusy(true); setFeedback(""); setSent(false);
    try {
      await sendRequest({ name: "Seasonal notes reader", email: String(fields.get("email") ?? ""), website: String(fields.get("website") ?? ""), subject: "Seasonal notes request", message: "I'd like to hear about seasonal notes and events. Please contact me with details." });
      form.reset(); setSent(true); setFeedback("Request received. Our team will follow up about seasonal notes.");
    } catch (error) { setFeedback(error instanceof Error ? error.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <form className={styles.notesForm} onSubmit={submit}><label htmlFor="seasonal-email">Seasonal Notes &amp; Events</label><p>Request occasional news from our team.</p><div><input id="seasonal-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Your email address" /><button type="submit" disabled={busy}>{busy ? "Sending…" : "Join"}</button></div><div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" maxLength={200} /></label></div>{feedback && <p role={sent ? "status" : "alert"}>{feedback}</p>}</form>;
}
