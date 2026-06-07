// Placeholder lantern mark. Intentionally simple so the owner can swap it for a
// real logo later — replace this whole component (or just the <svg>) with the
// final artwork. Uses currentColor so it inherits text color in any context.

export default function Logo({ className = "", showWordmark = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 40"
        width="28"
        height="35"
        role="img"
        aria-label="Lantern Barn lantern logo"
        className="shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* top ring + handle */}
        <path d="M16 2c2 0 3.2 1.4 3.2 3.2" />
        <path d="M16 2c-2 0-3.2 1.4-3.2 3.2" />
        {/* cap */}
        <path d="M9 8h14l-1.6 3H10.6z" />
        {/* glass body */}
        <rect x="10" y="11" width="12" height="20" rx="2.5" />
        {/* base */}
        <path d="M8.5 31h15l-1.5 5h-12z" />
        {/* warm flame */}
        <path
          d="M16 16c1.6 1.4 2.4 3 2.4 4.6A2.4 2.4 0 0116 23a2.4 2.4 0 01-2.4-2.4c0-1.6.8-3.2 2.4-4.6z"
          fill="#E0A458"
          stroke="#E0A458"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-xl font-semibold tracking-tight">
          Lantern Barn
        </span>
      )}
    </span>
  );
}
