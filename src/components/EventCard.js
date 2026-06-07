import Link from "next/link";
import Image from "next/image";
import { imageUrl, imageAlt } from "@/sanity/image";
import { formatEventDate, formatEventBadge } from "@/lib/format";

export default function EventCard({ event }) {
  const img = imageUrl(event.image, 800);
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link href={`/events/${event.slug}`} className="media-zoom relative block aspect-[16/10]">
        {img ? (
          <Image
            src={img}
            alt={imageAlt(event.image, event.title)}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-sand" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-pine shadow-soft">
          {formatEventBadge(event.startsAt)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {event.recurring && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-clay">
            {event.recurring}
          </p>
        )}
        <h3 className="text-xl font-semibold text-pine">
          <Link href={`/events/${event.slug}`} className="hover:text-moss">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink/60">
          {formatEventDate(event.startsAt, event.endsAt)}
        </p>
        {event.location && (
          <p className="mt-0.5 text-sm text-ink/60">{event.location}</p>
        )}
        <p className="mt-3 line-clamp-3 text-sm text-ink/75">{event.summary}</p>
        <div className="mt-4 flex-1" />
        <Link
          href={`/events/${event.slug}`}
          className="text-sm font-semibold text-pine underline-offset-4 hover:underline"
        >
          Details &rarr;
        </Link>
      </div>
    </article>
  );
}
