import { getSiteSettings } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import HoursCard from "@/components/HoursCard";

export const metadata = {
  title: "Visit",
  description:
    "Hours, directions, parking, and accessibility for Lantern Barn on the Ottauquechee River in Bridgewater, Vermont. Dog-friendly, riverside seating, free wifi.",
  alternates: { canonical: "/visit" },
};

const AMENITIES = [
  { icon: "🅿️", title: "Free parking", body: "On-site lot right by the barn, with overflow along the lane." },
  { icon: "🐾", title: "Dog-friendly", body: "Leashed pups are always welcome on the patio and lawn." },
  { icon: "🌊", title: "Riverside & outdoor seating", body: "Deck and lawn seating right on the Ottauquechee." },
  { icon: "📶", title: "Free wifi", body: "Reliable wifi for a quiet work session or a slow scroll." },
  { icon: "♿", title: "Wheelchair accessible", body: "Step-free entrance and accessible restroom on the main floor." },
  { icon: "🚲", title: "Bike & paddle friendly", body: "Right off Route 4 — a natural stop on a ride or river day." },
];

export default async function VisitPage() {
  const site = await getSiteSettings();

  // Build a Google Maps embed from the address (no API key required).
  const mapQuery = encodeURIComponent(
    site.address?.replace(/\s*\(placeholder.*\)/i, "") || "Bridgewater, VT"
  );
  const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <div className="py-14 sm:py-20">
      <div className="container-barn">
        <SectionHeading
          eyebrow="Plan your visit"
          title="Come find us on the river"
          lead="We're an easy stop right off Route 4 in Bridgewater. Here's everything you need to plan your visit."
          as="h1"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <HoursCard site={site} />

          {/* Map */}
          <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-ink/5">
            <iframe
              title="Map to Lantern Barn"
              src={mapEmbedSrc}
              className="h-[320px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Amenities */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-pine">Good to know</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((a) => (
              <div key={a.title} className="card p-6">
                <div className="text-2xl" aria-hidden="true">{a.icon}</div>
                <h3 className="mt-3 text-lg font-semibold text-pine">{a.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 rounded-2xl bg-sand/70 px-6 py-4 text-sm text-ink/70">
          Note: the address shown is a placeholder while we finalize the listing.
          Tap <span className="font-semibold">Get directions</span> for the most
          accurate route.
        </p>
      </div>
    </div>
  );
}
