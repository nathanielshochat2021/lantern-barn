import { getEvents } from "@/lib/content";
import { isUpcoming } from "@/lib/format";
import SectionHeading from "@/components/SectionHeading";
import EventCard from "@/components/EventCard";

export const metadata = {
  title: "Events",
  description:
    "Live music, vinyl mornings, riverside yoga, game nights, and more at Lantern Barn in Bridgewater, Vermont.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const all = await getEvents();
  const upcoming = all
    .filter(isUpcoming)
    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
  const past = all
    .filter((e) => !isUpcoming(e))
    .sort((a, b) => new Date(b.startsAt) - new Date(a.startsAt));

  return (
    <div className="container-barn py-14 sm:py-20">
      <SectionHeading
        eyebrow="What's on"
        title="Events at the barn"
        lead="There's almost always something happening on the river — and you're invited. Most events are free; just show up."
        as="h1"
      />

      {upcoming.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      ) : (
        <div className="mt-12 card p-10 text-center">
          <p className="text-lg text-ink/70">
            No events on the calendar right now — check back soon, or{" "}
            <a href="/contact?topic=Event" className="font-semibold text-clay underline">
              ask us what&apos;s coming up
            </a>
            .
          </p>
        </div>
      )}

      {past.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-pine">Recently at the barn</h2>
          <div className="mt-8 grid gap-6 opacity-80 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
