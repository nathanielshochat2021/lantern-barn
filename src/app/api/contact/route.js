// Contact form handler.
//
// - Validates name / email / message.
// - If RESEND_API_KEY and CONTACT_TO_EMAIL are set, emails the inquiry via
//   Resend's REST API (plain fetch, no SDK).
// - Otherwise it logs the inquiry and returns success, so the form is fully
//   usable in local dev and before email is configured.

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").toString().trim();
  const email = (body.email || "").toString().trim();
  const topic = (body.topic || "General").toString().trim();
  const message = (body.message || "").toString().trim();

  // Validation
  if (!name) return Response.json({ error: "Please add your name." }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 5)
    return Response.json({ error: "Please add a short message." }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  // If email isn't configured, log and succeed so the form still works.
  if (!apiKey || !to) {
    console.log("[contact] New inquiry (email not configured):", {
      name,
      email,
      topic,
      message,
    });
    return Response.json({ ok: true });
  }

  // Send via Resend REST API.
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Use Resend's onboarding sender until the owner's domain is verified;
        // swap to e.g. "Lantern Barn <hello@lanternbarn.com>" after verification.
        from: process.env.CONTACT_FROM_EMAIL || "Lantern Barn <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `[Lantern Barn] ${topic} — ${name}`,
        text: `Topic: ${topic}\nName: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[contact] Resend error:", res.status, detail);
      return Response.json(
        { error: "We couldn't send your message right now. Please email us directly." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
