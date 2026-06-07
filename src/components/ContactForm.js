"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const TOPICS = ["General", "Event", "Order", "Private hire", "Press"];

// Contact form with a topic selector that can be pre-filled via ?topic=.
// Posts to /api/contact. Shows loading / success / error states.
export default function ContactForm() {
  const searchParams = useSearchParams();
  // Normalize an incoming ?topic= value against our known list (case-insensitive).
  const rawTopic = searchParams.get("topic") || "";
  const initialTopic =
    TOPICS.find((t) => t.toLowerCase() === rawTopic.toLowerCase()) || "General";

  const [topic, setTopic] = useState(initialTopic);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = e.currentTarget;
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      topic: form.topic.value,
      message: form.message.value.trim(),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setMessage("Thanks for reaching out — we'll be in touch soon!");
      form.reset();
      setTopic("General");
    } catch (err) {
      setStatus("error");
      setMessage(err.message || "Could not send your message. Please try again.");
    }
  }

  const field =
    "w-full rounded-xl border border-pine/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-lantern";

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <p className="text-lg font-semibold text-pine">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-pine">
            Name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-pine">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className={field} placeholder="you@example.com" />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block text-sm font-semibold text-pine">
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={field}
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-pine">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className={field} placeholder="How can we help?" />
      </div>

      {message && status === "error" && (
        <p role="alert" className="text-sm font-medium text-clay">{message}</p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-70">
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
