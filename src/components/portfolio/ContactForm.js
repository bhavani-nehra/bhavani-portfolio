"use client";

import { CheckCircle, DownloadSimple, PaperPlaneTilt } from "@phosphor-icons/react";
import { useState } from "react";
import styles from "./site.module.css";

const INITIAL = { name: "", email: "", company: "", message: "" };

export function ContactForm({ resumeHref }) {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((curr) => ({ ...curr, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className={styles.formPanel} role="status">
        <CheckCircle size={40} weight="fill" className={styles.okIcon} aria-hidden="true" />
        <h3 className={styles.okTitle}>Message sent.</h3>
        <p className={styles.okCopy}>
          Thanks for writing. Bhavani will reply soon. While you wait, the
          resume is a good place to start.
        </p>
        <div className={styles.formActions}>
          <a href={resumeHref} className={styles.ghost} download>
            Resume
            <DownloadSimple size={18} weight="bold" aria-hidden="true" />
          </a>
          <button type="button" className={styles.ghost} onClick={() => setStatus("idle")}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  const busy = status === "loading";

  return (
    <form className={styles.formPanel} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Your name" required disabled={busy} />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required disabled={busy} />
      </div>
      <div className={styles.field}>
        <label htmlFor="company">Company or project (optional)</label>
        <input id="company" name="company" type="text" autoComplete="organization" value={form.company} onChange={handleChange} placeholder="Team, product or role" disabled={busy} />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">What are you building?</label>
        <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} placeholder="The challenge, the role or the idea." required disabled={busy} />
      </div>

      {status === "error" && (
        <p className={styles.formError} role="alert">
          {errorMsg || "Failed to send. Try again."}
        </p>
      )}

      <div className={styles.formActions}>
        <button type="submit" className={styles.primary} disabled={busy} aria-busy={busy}>
          {busy ? "Sending" : "Send message"}
          {!busy && <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />}
        </button>
        <a href={resumeHref} className={styles.ghost} download>
          Resume
          <DownloadSimple size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </form>
  );
}
