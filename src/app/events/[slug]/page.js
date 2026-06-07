import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getEventBySlug, getEventSlugs } from "@/lib/content";
import { imageUrl, imageAlt } from "@/sanity/image";
import { formatEventDate } from "@/lib/format";
import PortableText from "@/components/PortableText";

// Pre-render every known event at build time; new CMS events are rendered
// on-demand and cached (revalidate) thanks to the content layer.
export async function generateStaticParams() {
  const slugs = await getEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const event = await getEventBySlug(params.slug);
  if (!event) return { title: "Event not found" };
  const og = imageUrl(event.image, 1200);
  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: event.title,
      description: event.summary,
      images: og ? [{ url: og, width: 1200, height: 630 }] : undefined,
    },
  };
}

export default async function EventDetailPage({ params }) {
  const event = await getEventBySlug(params.slug);
  if (!event) notFound();

  const img = imageUrl(event.image, 1600);

  return (
    <article className="py-10 sm:py-14">
      <div className="container-barn">
        <Link href="/events" className="text-sm font-semibold text-pine hover:text-moss">
          &larr; All events
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Body */}
          <div>
            {event.recurring && (
              <p className="text-sm font-semibold uppercase tracking-wider text-clay">
                {event.recurring}
              </p>
            )}
            <h1 className="mt-2 text-4xl font-semibold text-pine sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-4 text-lg text-ink/70">{event.summary}</p>

            {img && (
              <div className="media-zoom relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={img}
                  alt={imageAlt(event.image, event.title)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="mt-8">
              <PortableText value={event.body} />
            </div>
          </div>

          {/* Sticky detail / CTA card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6 sm:p-7">
              <h2 className="text-lg font-semibold text-pine">Event details</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-ink/50">When</dt>
                  <dd className="mt-0.5 text-ink/85">
                    {formatEventDate(event.startsAt, event.endsAt)}
                  </dd>
                </div>
                {event.location && (
                  <div>
                    <dt className="font-semibold text-ink/50">Where</dt>
                    <dd className="mt-0.5 text-ink/85">{event.location}</dd>
                  </div>
                )}
              </dl>

              {event.rsvpUrl ? (
                <a
                  href={event.rsvpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  RSVP / Tickets
                </a>
              ) : (
                <Link
                  href={`/contact?topic=Event`}
                  className="btn-primary mt-6 w-full"
                >
                  Ask about this event
                </Link>
              )}
              <Link href="/visit" className="btn-secondary mt-3 w-full">
                Directions to the barn
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
