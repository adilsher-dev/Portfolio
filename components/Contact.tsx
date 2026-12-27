"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
export default function Contact() {
  const [status, setStatus] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    if (!id) {
      const q = (k: string) => encodeURIComponent(String(data.get(k)));
      location.href = `mailto:${site.email}?subject=${q("subject")}&body=${q("message")}%0A%0A${q("name")} (${q("email")})`;
      return;
    }
    setStatus("Sending…");
    try {
      const r = await fetch(`https://formspree.io/f/${id}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); setStatus("Message sent.");
    } catch { setStatus(`Message not sent. Please email ${site.email}.`); }
  }
  return (
    <form onSubmit={send} className="card grid gap-4">
      {["name", "email", "subject"].map(f => <input key={f} name={f} type={f === "email" ? "email" : "text"} required aria-label={f} placeholder={f[0].toUpperCase() + f.slice(1)} className="field" />)}
      <textarea name="message" required rows={5} aria-label="Message" placeholder="Message" className="field" />
      <button className="btn primary justify-center">{id ? "Send message" : "Open in email app"}</button>
      <p role="status">{status}</p>
    </form>
  );
}
