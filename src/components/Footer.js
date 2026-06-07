import Link from "next/link";
import Logo from "./Logo";
import NewsletterSignup from "./NewsletterSignup";
import { Fern } from "./Botanical";
import { getSiteSettings } from "@/lib/content";

// Server component: pulls site settings (hours, socials) from the content layer.
export default async function Footer() {
  const site = await getSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 overflow-hidden border-t-2 border-bark/40 bg-pine text-cream">
      {/* Newsletter band */}
      <div className="border-b border-cream/10">
        <div className="container-barn grid gap-8 py-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow text-lantern">stay in the loop</p>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Join the Lantern Barn community
            </h2>
            <p className="mt-3 max-w-md text-cream/75">
              Coffee specials, new events, and what&apos;s on the maker shelf —
              a friendly note now and then, never spam.
            </p>
          </div>
          <NewsletterSignup variant="dark" />
        </div>
        <Fern className="pointer-events-none absolute right-4 top-6 hidden h-24 w-auto text-cream/10 lg:block" />
      </div>

      {/* Main footer */}
      <div className="container-barn grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex text-cream" aria-label="Lantern Barn — home">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-cream/70">
            A restored barn and community gathering space on the Ottauquechee
            River in Bridgewater, Vermont.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-lantern">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link href="/events" className="hover:text-lantern">Events</Link></li>
            <li><Link href="/shop" className="hover:text-lantern">Shop</Link></li>
            <li><Link href="/visit" className="hover:text-lantern">Visit</Link></li>
            <li><Link href="/about" className="hover:text-lantern">About</Link></li>
            <li><Link href="/contact" className="hover:text-lantern">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-lantern">
            Hours
          </h3>
          <ul className="mt-4 space-y-1 text-sm text-cream/80">
            {site.hours?.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-cream/60">{h.open}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-lantern">
            Find us
          </h3>
          <address className="mt-4 space-y-2 text-sm not-italic text-cream/80">
            <p>{site.address}</p>
            {site.phone && (
              <p>
                <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-lantern">
                  {site.phone}
                </a>
              </p>
            )}
            {site.email && (
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-lantern">
                  {site.email}
                </a>
              </p>
            )}
          </address>
          <div className="mt-4 flex gap-4 text-sm">
            {site.instagram && (
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-lantern">
                Instagram
              </a>
            )}
            {site.facebook && (
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-lantern">
                Facebook
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-barn flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/55 sm:flex-row">
          <p>© {year} Lantern Barn. Bridgewater, Vermont.</p>
          <p>Made with care on the Ottauquechee.</p>
        </div>
      </div>
    </footer>
  );
}
