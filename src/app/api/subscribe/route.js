// Newsletter subscribe handler.
//
// Validates the email and (for now) logs it, returning success so the signup
// works out of the box. Wire up a real audience provider where marked below.

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = (body.email || "").toString().trim();
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  // ---------------------------------------------------------------------------
  // TODO: connect a real newsletter / audience provider here. Pick one:
  //
  //  • Mailchimp   — POST https://<dc>.api.mailchimp.com/3.0/lists/<id>/members
  //                  with { email_address, status: "subscribed" }, Basic auth
  //                  using `anystring:MAILCHIMP_API_KEY`.
  //  • Buttondown  — POST https://api.buttondown.email/v1/subscribers
  //                  with { email }, header `Authorization: Token BUTTONDOWN_API_KEY`.
  //  • ConvertKit  — POST https://api.convertkit.com/v3/forms/<id>/subscribe
  //                  with { api_key, email }.
  //  • Resend      — Audiences API: POST https://api.resend.com/audiences/<id>/contacts
  //                  with { email }, Bearer RESEND_API_KEY.
  //
  // Read the provider key from process.env, fetch() to their API, and handle
  // their error responses. Until then we just log and succeed.
  // ---------------------------------------------------------------------------

  console.log("[subscribe] New newsletter signup:", email);

  return Response.json({ ok: true });
}
