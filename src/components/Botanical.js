// Folk / woodcut-style line illustrations, drawn in code so they're crisp,
// recolorable (currentColor), and have no licensing strings attached. Used as
// section dividers, hero accents, and signpost icons to give the site a
// hand-printed, cabin-y, botanical feel. The owner's real art/photos layer in
// later via Sanity; these are the connective tissue around them.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function Fern({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M24 62V8" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 14 + i * 8;
        const len = 16 - i * 1.6;
        return (
          <g key={i}>
            <path d={`M24 ${y} q-${len} -4 -${len + 2} -10`} />
            <path d={`M24 ${y} q${len} -4 ${len + 2} -10`} />
          </g>
        );
      })}
      <path d="M24 8q-3 -4 0 -7q3 3 0 7" />
    </svg>
  );
}

export function Pines({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M16 50V40M16 8l-9 16h5l-7 12h22l-7-12h5z" />
      <path d="M44 50V36M44 14l-7 12h4l-6 10h18l-6-10h4z" />
      <path d="M2 50h60" />
    </svg>
  );
}

export function Sun({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" {...base} {...props}>
      <circle cx="28" cy="28" r="11" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const x1 = 28 + Math.cos(a) * 15;
        const y1 = 28 + Math.sin(a) * 15;
        const x2 = 28 + Math.cos(a) * 22;
        const y2 = 28 + Math.sin(a) * 22;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </svg>
  );
}

export function Moon({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M30 6a18 18 0 1 0 0 36a14 14 0 0 1 0-36z" />
      <circle cx="14" cy="10" r="0.8" />
      <circle cx="38" cy="40" r="0.8" />
    </svg>
  );
}

export function Mushroom({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M8 26a16 12 0 0 1 32 0z" />
      <path d="M18 26v16a6 6 0 0 0 12 0V26" />
      <circle cx="18" cy="18" r="1.6" />
      <circle cx="28" cy="15" r="1.6" />
      <circle cx="24" cy="22" r="1.2" />
    </svg>
  );
}

export function Acorn({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M10 18a10 14 0 0 0 20 0z" />
      <path d="M8 18h24" />
      <path d="M10 14a10 5 0 0 1 20 0z" />
      <path d="M20 8V3" />
    </svg>
  );
}

export function River({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 72 32" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M2 10q9 -8 18 0t18 0t18 0t14 0" />
      <path d="M2 20q9 -8 18 0t18 0t18 0t14 0" />
    </svg>
  );
}

export function Lantern({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M20 4c2.5 0 4 1.8 4 4M20 4c-2.5 0-4 1.8-4 4" />
      <path d="M11 11h18l-2 4H13z" />
      <rect x="13" y="15" width="14" height="24" rx="3" />
      <path d="M10 39h20l-2 6H12z" />
      <path d="M20 21c2 1.8 3 3.6 3 5.4a3 3 0 0 1-6 0c0-1.8 1-3.6 3-5.4z" fill="currentColor" />
    </svg>
  );
}

export function CoffeeCup({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...base} {...props}>
      <path d="M10 20h26v10a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10z" />
      <path d="M36 22h4a5 5 0 0 1 0 10h-4" />
      <path d="M18 8c-2 3 2 4 0 7M26 8c-2 3 2 4 0 7" />
    </svg>
  );
}

// A horizontal folk divider: a centered motif flanked by hairlines.
export function FolkDivider({ motif = "river", className = "" }) {
  const Motif = { river: River, fern: Fern, sun: Sun, pines: Pines, acorn: Acorn }[motif] || River;
  return (
    <div className={`rule-folk ${className}`} aria-hidden="true">
      <Motif className="h-6 w-auto shrink-0 text-pine/45" />
    </div>
  );
}
