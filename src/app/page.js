import Link from "next/link";
import Image from "next/image";
import {
  getSiteSettings,
  getUpcomingEvents,
  getFeaturedProducts,
} from "@/lib/content";
import { imageUrl, imageAlt } from "@/sanity/image";
import SectionHeading from "@/components/SectionHeading";
import EventCard from "@/components/EventCard";
import ProductCard from "@/components/ProductCard";
import HoursCard from "@/components/HoursCard";
import Gallery from "@/components/Gallery";
import NewsletterSignup from "@/components/NewsletterSignup";

// Feature tiles communicate "what is Lantern Barn" at a glance.
const FEATURES = [
  {
    title: "Coffee, done right",
    body: "Small-batch espresso, pour-overs, and pastries — the heart of every morning.",
    icon: "☕",
  },
  {
    title: "Riverside seating",
    body: "Pull up a chair on the deck or the lawn and let the Ottauquechee set the pace.",
    icon: "🌊",
  },
  {
    title: "Events & games",
    body: "Live music, yoga, vinyl mornings, and a game loft that's always open.",
    icon: "🎲",
  },
  {
    title: "Local makers",
    body: "A shelf of Vermont-made goods — candles, honey, mugs, and more.",
    icon: "🕯️",
  },
];

export default async function HomePage() {
  const [site, events, products] = await Promise.all([
    getSiteSettings(),
    getUpcomingEvents(3),
    getFeaturedProducts(3),
  ]);

  const heroSrc = imageUrl(site.heroImage, 2000);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative">
        <div className="absolute inset-0">
          {heroSrc && (
            <Image
              src={heroSrc}
              alt={imageAlt(site.heroImage, "The Ottauquechee River beside Lantern Barn")}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          {/* Warm gradient scrim for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-pine/85 via-pine/45 to-ink/30" />
        </div>

        <div className="container-barn relative flex min-h-[72vh] flex-col justify-end py-16 sm:min-h-[78vh]">
          <div className="max-w-2xl animate-fade-up text-cream">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-lantern">
              Bridgewater, Vermont · on the Ottauquechee
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {site.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/90">
              {site.heroSubhead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/visit" className="btn-primary">
                Visit the Barn
              </Link>
              <Link href="/events" className="btn-ghost-light">
                See what&apos;s on
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- WELCOME ---------------- */}
      <section className="container-barn py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="What is Lantern Barn?"
            title="A warm place to gather, by the water."
            lead={site.description}
          />
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-5">
                <div className="text-2xl" aria-hidden="true">{f.icon}</div>
                <h3 className="mt-3 text-lg font-semibold text-pine">{f.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- UPCOMING EVENTS ---------------- */}
      {events.length > 0 && (
        <section className="bg-sand/60 py-16 sm:py-20">
          <div className="container-barn">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Mark your calendar"
                title="Upcoming at the barn"
              />
              <Link href="/events" className="btn-secondary">
                All events
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- VISIT / CREDIBILITY ---------------- */}
      <section className="container-barn py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Plan your visit"
              title="Find us on the river in Bridgewater."
              lead="Easy to find, easier to stay a while. Free parking, dog-friendly, riverside seating, and good wifi when you need it."
            />
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-ink/75">
              <li className="rounded-xl bg-sand/70 px-4 py-3">🐾 Dog-friendly patio</li>
              <li className="rounded-xl bg-sand/70 px-4 py-3">🅿️ Free parking</li>
              <li className="rounded-xl bg-sand/70 px-4 py-3">📶 Free wifi</li>
              <li className="rounded-xl bg-sand/70 px-4 py-3">♿ Wheelchair accessible</li>
            </ul>
            <Link href="/visit" className="btn-primary mt-7">
              Visit the Barn
            </Link>
          </div>
          <HoursCard site={site} />
        </div>
      </section>

      {/* ---------------- FEATURED SHOP ---------------- */}
      {products.length > 0 && (
        <section className="bg-sand/60 py-16 sm:py-20">
          <div className="container-barn">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="From the maker shelf"
                title="Take a little Vermont home"
              />
              <Link href="/shop" className="btn-secondary">
                Visit the shop
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- GALLERY STRIP ---------------- */}
      {site.gallery?.length > 0 && (
        <section className="container-barn py-16 sm:py-20">
          <SectionHeading
            eyebrow="A look around"
            title="The barn, the river, the light"
            className="mb-8"
          />
          <Gallery images={site.gallery} variant="strip" />
        </section>
      )}

      {/* ---------------- NEWSLETTER BAND ---------------- */}
      <section className="container-barn pb-20">
        <div className="overflow-hidden rounded-3xl bg-pine px-6 py-12 text-cream shadow-card sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Become part of the barn.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/80">
              Be first to hear about events, seasonal coffee, and new goods on the
              shelf. Join the community list — we&apos;ll save you a seat.
            </p>
            <NewsletterSignup variant="dark" className="mx-auto mt-7 max-w-lg" />
          </div>
        </div>
      </section>
    </>
  );
}
