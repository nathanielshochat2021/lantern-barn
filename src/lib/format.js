// Small formatting helpers shared across pages.

const TZ = "America/New_York"; // Vermont

export function formatEventDate(startsAt, endsAt) {
  if (!startsAt) return "";
  const start = new Date(startsAt);
  const dateStr = start.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: TZ,
  });
  const startTime = start.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });
  if (!endsAt) return `${dateStr} · ${startTime}`;
  const endTime = new Date(endsAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });
  return `${dateStr} · ${startTime} – ${endTime}`;
}

// Compact date for cards / badges, e.g. "Sun, Jun 8".
export function formatEventBadge(startsAt) {
  if (!startsAt) return "";
  return new Date(startsAt).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: TZ,
  });
}

export function formatPrice(price) {
  if (price == null || Number.isNaN(Number(price))) return "";
  return `$${Number(price).toFixed(Number(price) % 1 === 0 ? 0 : 2)}`;
}

// True if an event has not finished yet (used for "upcoming" filtering of
// sample data; Sanity does this in GROQ).
export function isUpcoming(event) {
  const end = event.endsAt || event.startsAt;
  if (!end) return false;
  return new Date(end).getTime() >= Date.now();
}
