import { Suspense } from "react";
import { getSiteSettings } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Lantern Barn in Bridgewater, Vermont — general questions, events, orders, private hire, and press.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const site = await getSiteSettings();

  return (
    <div className="container-barn py-14 sm:py-20">
      <SectionHeading
        eyebrow="Say hello"
        title="Get in touch"
        lead="Questions about an event, an order, a private hire, or just want to say hi? Drop us a line — we read everything."
        as="h1"
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        {/* useSearchParams (for ?topic=) requires a Suspense boundary in the App Router. */}
        <Suspense fallback={<div className="card p-8 text-ink/50">Loading form…</div>}>
          <ContactForm />
        </Suspense>

        {/* Direct contact details */}
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-pine">Reach us directly</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/80">
              {site.email && (
                <li>
                  <span className="block font-semibold text-ink/50">Email</span>
                  <a href={`mailto:${site.email}`} className="text-clay underline">
                    {site.email}
                  </a>
                </li>
              )}
              {site.phone && (
                <li>
                  <span className="block font-semibold text-ink/50">Phone</span>
                  <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="text-clay underline">
                    {site.phone}
                  </a>
                </li>
              )}
              <li>
                <span className="block font-semibold text-ink/50">Find us</span>
                {site.address}
              </li>
            </ul>
            <div className="mt-5 flex gap-4 text-sm">
              {site.instagram && (
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine hover:text-moss">
                  Instagram
                </a>
              )}
              {site.facebook && (
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-pine hover:text-moss">
                  Facebook
                </a>
              )}
            </div>
          </div>

          <div className="card bg-pine p-6 text-cream">
            <h2 className="text-lg font-semibold">Planning a private event?</h2>
            <p className="mt-2 text-sm text-cream/80">
              The barn makes a memorable spot for gatherings, showers, and small
              celebrations on the river. Pick &ldquo;Private hire&rdquo; in the
              form and tell us your dates.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
