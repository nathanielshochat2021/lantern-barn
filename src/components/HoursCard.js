// Location-credibility card: hours, address, and a directions link.
// `today` highlights the current day so visitors can see at a glance if it's open.

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function HoursCard({ site, className = "" }) {
  const todayName = WEEKDAYS[new Date().getDay()];

  return (
    <div className={`card p-6 sm:p-8 ${className}`}>
      <h3 className="text-xl font-semibold text-pine">Visit the Barn</h3>
      <p className="mt-2 text-sm text-ink/70">{site.address}</p>

      <dl className="mt-5 divide-y divide-ink/5">
        {site.hours?.map((h) => {
          const isToday = h.day === todayName;
          return (
            <div
              key={h.day}
              className={`flex items-center justify-between py-2 text-sm ${
                isToday ? "font-semibold text-pine" : "text-ink/75"
              }`}
            >
              <dt className="flex items-center gap-2">
                {h.day}
                {isToday && (
                  <span className="rounded-full bg-lantern/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-clay">
                    Today
                  </span>
                )}
              </dt>
              <dd>{h.open}</dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {site.mapUrl && (
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1"
          >
            Get directions
          </a>
        )}
        {site.phone && (
          <a
            href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}
            className="btn-secondary flex-1"
          >
            Call us
          </a>
        )}
      </div>
    </div>
  );
}
