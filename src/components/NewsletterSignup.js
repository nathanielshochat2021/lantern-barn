"use client";

import { useState } from "react";

// Newsletter signup form. Posts to /api/subscribe, which validates and (for now)
// logs the address. Shows loading / success / error states. Two visual variants:
// "light" (on cream backgrounds) and "dark" (on the pine footer).
export default function NewsletterSignup({ variant = "light", className = "" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setMessage("You're on the list — see you at the barn!");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err.message || "Could not subscribe. Please try again.");
    }
  }

  const dark = variant === "dark";
  const inputClasses = dark
    ? "w-full rounded-full border border-cream/30 bg-cream/10 px-5 py-3 text-cream placeholder:text-cream/50 focus:border-lantern"
    : "w-full rounded-full border border-pine/20 bg-white px-5 py-3 text-ink placeholder:text-ink/40 focus:border-lantern";

  return (
    <form onSubmit={onSubmit} className={className} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${variant}`}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          className={inputClasses}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary shrink-0 whitespace-nowrap disabled:opacity-70"
        >
          {status === "loading" ? "Joining…" : "Join the list"}
        </button>
      </div>
      {message && (
        <p
          role="status"
          className={`mt-3 text-sm ${
            status === "error"
              ? dark
                ? "text-lantern"
                : "text-clay"
              : dark
              ? "text-cream/90"
              : "text-moss"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
