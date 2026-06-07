import Link from "next/link";
import Image from "next/image";
import {
  getSiteSettings,
  getUpcomingEvents,
} from "@/lib/content";
import { imageUrl, imageAlt } from "@/sanity/image";
import { formatEventBadge } from "@/lib/format";
import NewsletterSignup from "@/components/NewsletterSignup";
import {
  Fern,
  Pines,
  Sun,
  Lantern,
  CoffeeCup,
  Mushroom,
  Acorn,
  River,
  FolkDivider,
} from "@/components/Botanical";

// The home page is a SIGNPOST HUB: a short hero, then big easy-tap tiles that
// send people straight to what they want (coffee/hours, events, shop, story),
// a tight "this week" strip, and the newsletter. Minimal scrolling.

// Big tappable destination tiles.
const TILES = [
  {
    href: "/visit",
    label: "Coffee & Hours",
    blurb: "Pour-overs, pastries, when we're open, and how to find us.",
    Icon: CoffeeCup,
    color: "bg-pine text-cream",
    accent: "text-lantern",
  },
  {
    href: "/events",
    label: "What's On",
    blurb: "Vinyl mornings, open mics, riverside yoga, game nights.",
    Icon: Sun,
    color: "bg-rust text-cream",
    accent: "text-cream",
  },
  {
    href: "/shop",
    label: "The Shop",
    blurb: "Mugs, candles, honey, coffee — goods from local makers.",
    Icon: Mushroom,
    color: "bg-ochre text-pine",
    accent: "text-pine",
  },
  {
    href: "/about",
    label: "Our Story",
    blurb: "An old barn, a living river, a new gathering place.",
    Icon: Acorn,
    color: "bg-moss text-cream",
    accent: "text-cream",
  },
];

export default async function HomePage() {
  const [site, events] = await Promise.all([
    getSiteSettings(),
    getUpcomingEvents(3),
  ]);

  const heroSrc = imageUrl(site.heroImage, 1800);

  return (
    <>
      {/* ---------------- HERO (compact) ---------------- */}
      <section className="relative overflow-hidden border-b-2 border-bark/30">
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
          <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/65 to-pine/35" />
          {/* paper grain over the photo so it reads printed, not glossy */}
          <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(0,0,0,0.5)_1px,transparent_1px)] [background-size:4px_4px]" />
        </div>

        {/* swaying hanging ferns, like dried plants in a cabin window */}
        <Fern className="pointer-events-none absolute -top-2 left-6 h-28 w-auto origin-top text-cream/30 animate-sway sm:left-12 sm:h-40" />
        <Fern className="pointer-events-none absolute -top-2 right-6 h-28 w-auto origin-top -scale-x-100 text-cream/30 animate-sway sm:right-12 sm:h-40" />

        <div className="container-barn relative flex min-h-[58vh] flex-col items-center justify-center py-16 text-center sm:min-h-[62vh]">
          <p className="eyebrow text-cream/90">Bridgewater, Vermont · on the river</p>
          <h1 className="mt-1 max-w-3xl text-4xl font-semibold leading-[1.05] text-cream sm:text-6xl">
            {site.heroHeadline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/90">{site.heroSubhead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/visit" className="btn-primary">Visit the Barn</Link>
            <Link href="/events" className="btn-ghost-light">See what&apos;s on</Link>
          </div>
        </div>
      </section>

      {/* ---------------- SIGNPOST TILES (easy clicks) ---------------- */}
      <section className="container-barn -mt-10 pb-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map(({ href, label, blurb, Icon, color, accent }) => (
            <Link
              key={href}
              href={href}
              className={`group relative flex flex-col rounded-xl border-2 border-bark/30 p-6 shadow-card transition hover:-translate-y-1 ${color}`}
            >
              <Icon className={`h-12 w-auto ${accent} transition group-hover:rotate-[-6deg]`} />
              <h2 className="mt-4 text-2xl font-semibold">{label}</h2>
              <p className="mt-1 text-sm opacity-85">{blurb}</p>
              <span className={`mt-4 font-hand text-xl ${accent}`}>this way &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- WELCOME (short) ---------------- */}
      <section className="container-barn py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Lantern className="mx-auto h-12 w-auto text-clay" />
          <p className="prose-barn mt-4 text-xl">{site.description}</p>
        </div>
        <FolkDivider motif="river" className="mx-auto mt-10 max-w-md" />
      </section>

      {/* ---------------- THIS WEEK (tight strip) ---------------- */}
      {events.length > 0 && (
        <section className="container-barn pb-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">on the calendar</p>
              <h2 className="text-3xl font-semibold text-pine">This week at the barn</h2>
            </div>
            <Link href="/events" className="btn-secondary hidden sm:inline-flex">All events</Link>
          </div>
          <ul className="overflow-hidden rounded-xl border-2 border-bark/30 bg-[#FCF7EB]">
            {events.map((event, i) => (
              <li key={event._id} className={i > 0 ? "border-t-2 border-bark/15" : ""}>
                <Link
                  href={`/events/${event.slug}`}
                  className="flex items-center gap-4 px-5 py-4 transition hover:bg-sand/60"
                >
                  <span className="flex w-16 shrink-0 flex-col items-center rounded-lg bg-pine px-2 py-1.5 text-center text-cream">
                    <span className="font-hand text-lg leading-none">
                      {formatEventBadge(event.startsAt).split(",")[0]}
                    </span>
                    <span className="text-sm font-semibold leading-tight">
                      {formatEventBadge(event.startsAt).split(", ")[1]}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg font-semibold text-pine">
                      {event.title}
                    </span>
                    <span className="block truncate text-sm text-ink/60">
                      {event.recurring ? `${event.recurring} · ` : ""}
                      {event.location}
                    </span>
                  </span>
                  <span aria-hidden="true" className="font-hand text-xl text-clay">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/events" className="btn-secondary mt-5 w-full sm:hidden">All events</Link>
        </section>
      )}

      {/* ---------------- NEWSLETTER BAND ---------------- */}
      <section className="container-barn pb-20">
        <div className="relative overflow-hidden rounded-2xl border-2 border-bark/40 bg-pine px-6 py-12 text-cream shadow-frame sm:px-12 sm:py-14">
          <Pines className="pointer-events-none absolute -bottom-2 -left-3 h-24 w-auto text-cream/15" />
          <Pines className="pointer-events-none absolute -bottom-2 -right-3 h-24 w-auto -scale-x-100 text-cream/15" />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="eyebrow text-lantern">pull up a chair</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Become part of the barn.</h2>
            <p className="mx-auto mt-3 max-w-xl text-cream/80">
              Events, seasonal coffee, and new goods on the shelf — a friendly
              note now and then. We&apos;ll save you a seat.
            </p>
            <NewsletterSignup variant="dark" className="mx-auto mt-7 max-w-lg" />
          </div>
        </div>
      </section>
    </>
  );
}
