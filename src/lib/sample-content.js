// Built-in SAMPLE CONTENT.
//
// This is what the site shows before any Sanity account is connected, so the
// whole thing renders complete and looks real on day one. Once Sanity env vars
// are set, src/lib/content.js reads from the CMS instead and this is ignored.
//
// Dates for events are computed RELATIVE TO NOW so the "upcoming events"
// sections always have fresh, future-dated entries no matter when the site is
// viewed in this sample mode.

// --- date helpers (sample data only) ---------------------------------------
function atHour(date, hour, minute = 0) {
  const d = new Date(date);
  d.setHours(hour, minute, 0, 0);
  return d;
}

// Next occurrence of a given weekday (0=Sun..6=Sat), at least `minDays` out.
function nextWeekday(weekday, minDays = 1) {
  const d = new Date();
  d.setDate(d.getDate() + minDays);
  while (d.getDay() !== weekday) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

function iso(date) {
  return date.toISOString();
}

// Unsplash sample photos (allowlisted in next.config.mjs). Swapped out for the
// owner's real photos via Sanity after launch.
const PHOTO = {
  heroRiver:
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80",
  barn:
    "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1600&q=80",
  coffee:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
  riverside:
    "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=1200&q=80",
  vinyl:
    "https://images.unsplash.com/photo-1483412468200-72182dad8efa?auto=format&fit=crop&w=1200&q=80",
  openMic:
    "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
  yoga:
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
  boardGames:
    "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1200&q=80",
  mug:
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=80",
  candle:
    "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1000&q=80",
  tote:
    "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=80",
  honey:
    "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1000&q=80",
  beans:
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1000&q=80",
  stickers:
    "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=1000&q=80",
  galleryA:
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=80",
  galleryB:
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
  galleryC:
    "https://images.unsplash.com/photo-1463797221720-6b07e6426c24?auto=format&fit=crop&w=1000&q=80",
  galleryD:
    "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?auto=format&fit=crop&w=1000&q=80",
};

// Portable-text-ish body, but in sample mode we use simple block arrays that
// our PortableText renderer understands (real Sanity returns the same shape).
function blocks(...paragraphs) {
  return paragraphs.map((text, i) => ({
    _type: "block",
    _key: `b${i}`,
    style: "normal",
    children: [{ _type: "span", _key: `s${i}`, text, marks: [] }],
  }));
}

// --- site settings ----------------------------------------------------------
export const sampleSiteSettings = {
  name: "Lantern Barn",
  tagline: "Coffee, community, and the river — in a restored Vermont barn.",
  description:
    "Lantern Barn is a restored post-and-beam barn and community gathering space on the Ottauquechee River in Bridgewater, Vermont. Come for the coffee, stay for the riverside seating, events, games, and a shelf of goods from local makers.",
  heroHeadline: "Gather at the river.",
  heroSubhead:
    "A warm spot for coffee, community, and slow Vermont mornings — right on the Ottauquechee in Bridgewater.",
  heroImage: {
    url: PHOTO.heroRiver,
    alt: "Morning light over the Ottauquechee River beside the barn",
  },
  // PLACEHOLDER ADDRESS — confirm and replace before launch.
  address: "1234 US-4, Bridgewater, VT 05034 (placeholder address)",
  phone: "(802) 555-0142",
  email: "hello@lanternbarn.com",
  mapUrl: "https://maps.google.com/?q=Bridgewater+VT+05034",
  instagram: "https://instagram.com/lanternbarnvt",
  facebook: "https://facebook.com/lanternbarnvt",
  hours: [
    { day: "Monday", open: "Closed" },
    { day: "Tuesday", open: "7:00 AM – 2:00 PM" },
    { day: "Wednesday", open: "7:00 AM – 2:00 PM" },
    { day: "Thursday", open: "7:00 AM – 2:00 PM" },
    { day: "Friday", open: "7:00 AM – 6:00 PM" },
    { day: "Saturday", open: "8:00 AM – 6:00 PM" },
    { day: "Sunday", open: "8:00 AM – 3:00 PM" },
  ],
  gallery: [
    { url: PHOTO.barn, alt: "The restored post-and-beam barn at golden hour" },
    { url: PHOTO.riverside, alt: "Riverside seating along the Ottauquechee" },
    { url: PHOTO.coffee, alt: "A fresh pour-over coffee on the counter" },
    { url: PHOTO.galleryA, alt: "Warm string lights inside the barn" },
    { url: PHOTO.galleryB, alt: "Sunlight through Vermont maples by the water" },
    { url: PHOTO.galleryC, alt: "The river running clear over smooth stones" },
    { url: PHOTO.galleryD, alt: "Quiet morning fog lifting off the river" },
    { url: PHOTO.vinyl, alt: "Records spinning during Sunday Coffee & Vinyl" },
  ],
};

// --- events -----------------------------------------------------------------
export const sampleEvents = [
  {
    _id: "evt-coffee-vinyl",
    title: "Sunday Coffee & Vinyl",
    slug: "sunday-coffee-and-vinyl",
    startsAt: iso(atHour(nextWeekday(0, 1), 9)), // Sunday 9am
    endsAt: iso(atHour(nextWeekday(0, 1), 12)),
    location: "The Barn — main room",
    recurring: "Every Sunday",
    summary:
      "Bring a record or just your ears. We spin vinyl all morning while the coffee flows. Cozy, low-key, all ages welcome.",
    image: { url: PHOTO.vinyl, alt: "Records and a turntable in warm light" },
    rsvpUrl: "",
    body: blocks(
      "There's no better way to start a Sunday. Pull up a chair by the window, order a pour-over, and let the records play.",
      "Want to share something from your collection? Bring a record and we'll add it to the morning's rotation. We keep the volume conversational — this is a hang, not a concert.",
      "Free to attend. Coffee and pastries available at the counter."
    ),
  },
  {
    _id: "evt-open-mic",
    title: "Open Mic Night",
    slug: "open-mic-night",
    startsAt: iso(atHour(nextWeekday(5, 2), 18, 30)), // Friday 6:30pm
    endsAt: iso(atHour(nextWeekday(5, 2), 21)),
    location: "The Barn — riverside stage",
    recurring: "First Friday monthly",
    summary:
      "Songs, poems, stories, stand-up — the riverside stage is yours for five minutes. Sign-ups at the door.",
    image: { url: PHOTO.openMic, alt: "A microphone lit on a small stage" },
    rsvpUrl: "https://example.com/open-mic-signup",
    body: blocks(
      "Our favorite night of the month. The barn doors open to the river, the lanterns come on, and the stage is open to anyone brave enough to take it.",
      "Sign-ups start at 6:00 PM at the door — five minutes or one song each, first come first served. Performers get a free drink on us.",
      "Not performing? Come cheer. It's the warmest crowd in the valley."
    ),
  },
  {
    _id: "evt-yoga",
    title: "Riverside Morning Yoga",
    slug: "riverside-morning-yoga",
    startsAt: iso(atHour(nextWeekday(6, 2), 8)), // Saturday 8am
    endsAt: iso(atHour(nextWeekday(6, 2), 9, 15)),
    location: "Riverbank lawn (weather permitting)",
    recurring: "Saturdays in season",
    summary:
      "An all-levels flow on the lawn by the water, followed by coffee on the deck. Bring a mat; we'll bring the calm.",
    image: { url: PHOTO.yoga, alt: "A yoga mat on grass beside a river" },
    rsvpUrl: "https://example.com/yoga-rsvp",
    body: blocks(
      "Greet the morning with the sound of the river. Our all-levels flow runs about an hour on the lawn, with the Ottauquechee as your soundtrack.",
      "Mats are welcome from home, and we keep a few spares by the door. Afterward, stick around for a coffee on the deck — first cup is half-price for yogis.",
      "$15 drop-in, paid at the counter. Held indoors if the weather turns."
    ),
  },
  {
    _id: "evt-board-games",
    title: "Board Game & Puzzle Night",
    slug: "board-game-and-puzzle-night",
    startsAt: iso(atHour(nextWeekday(4, 2), 17)), // Thursday 5pm
    endsAt: iso(atHour(nextWeekday(4, 2), 20)),
    location: "The Barn — game loft",
    recurring: "Every other Thursday",
    summary:
      "From quick card games to the big communal puzzle, the loft is stocked. Snacks, warm drinks, good company.",
    image: { url: PHOTO.boardGames, alt: "Colorful board game pieces on a table" },
    rsvpUrl: "",
    body: blocks(
      "The game loft is open and the shelf is full — Catan, Ticket to Ride, a wall of card games, and a 1,000-piece puzzle that's always half-finished and waiting for you.",
      "Bring your own favorite or borrow ours. Hot cider and snacks at the counter. Families welcome early; the late tables tend to get competitive in the friendliest way.",
      "Free to attend, no sign-up needed — just show up."
    ),
  },
];

// --- products ---------------------------------------------------------------
// squareUrl is intentionally empty in sample mode so the UI shows the
// "ask to order" fallback. After launch, paste each item's Square link here
// (or in Sanity) and "Buy now" lights up.
export const sampleProducts = [
  {
    _id: "prod-mug",
    title: "Lantern Barn Stoneware Mug",
    slug: "stoneware-mug",
    price: 24,
    summary: "Hand-thrown by a Vermont potter. Holds a generous 12 oz of your morning.",
    image: { url: PHOTO.mug, alt: "A speckled stoneware coffee mug" },
    gallery: [{ url: PHOTO.mug, alt: "A speckled stoneware coffee mug" }],
    featured: true,
    soldOut: false,
    squareUrl: "",
    body: blocks(
      "Each mug is hand-thrown right here in the valley, so no two are exactly alike. The speckled glaze keeps your coffee warmer, longer.",
      "Microwave and dishwasher safe. Holds 12 oz."
    ),
  },
  {
    _id: "prod-candle",
    title: "Beeswax Lantern Candle",
    slug: "beeswax-candle",
    price: 18,
    summary: "Pure Vermont beeswax with a soft honey scent. Burns clean for 40+ hours.",
    image: { url: PHOTO.candle, alt: "A lit beeswax candle in an amber jar" },
    gallery: [{ url: PHOTO.candle, alt: "A lit beeswax candle in an amber jar" }],
    featured: true,
    soldOut: false,
    squareUrl: "",
    body: blocks(
      "Poured in small batches from local beeswax. The natural honey scent fills the room without being overpowering — the same candles we burn in the barn at dusk.",
      "40+ hour burn time. Reusable amber glass jar."
    ),
  },
  {
    _id: "prod-tote",
    title: "Riverside Canvas Tote",
    slug: "canvas-tote",
    price: 22,
    summary: "Heavyweight cotton canvas with our lantern mark. Built for market runs and river days.",
    image: { url: PHOTO.tote, alt: "A natural canvas tote bag" },
    gallery: [{ url: PHOTO.tote, alt: "A natural canvas tote bag" }],
    featured: true,
    soldOut: false,
    squareUrl: "",
    body: blocks(
      "A sturdy, oversized tote in heavyweight natural canvas, screen-printed with the Lantern Barn mark. Roomy enough for a farmers-market haul or a stack of library books.",
      "100% cotton. Reinforced handles."
    ),
  },
  {
    _id: "prod-honey",
    title: "Wildflower Honey",
    slug: "wildflower-honey",
    price: 14,
    summary: "Raw, unfiltered honey from hives just up the road. Bright, floral, local.",
    image: { url: PHOTO.honey, alt: "A jar of golden wildflower honey" },
    gallery: [{ url: PHOTO.honey, alt: "A jar of golden wildflower honey" }],
    featured: false,
    soldOut: false,
    squareUrl: "",
    body: blocks(
      "Raw and unfiltered, from wildflower hives just up the road. Lovely stirred into a cortado or drizzled over a warm scone.",
      "8 oz glass jar."
    ),
  },
  {
    _id: "prod-beans",
    title: "Whole-Bean Coffee — Barn Blend",
    slug: "whole-bean-coffee",
    price: 17,
    summary: "Our signature medium roast. Cocoa, toasted hazelnut, a clean finish. 12 oz bag.",
    image: { url: PHOTO.beans, alt: "A bag of whole coffee beans" },
    gallery: [{ url: PHOTO.beans, alt: "A bag of whole coffee beans" }],
    featured: false,
    soldOut: false,
    squareUrl: "",
    body: blocks(
      "The same beans we brew at the counter. A balanced medium roast with notes of cocoa and toasted hazelnut and a clean, easygoing finish.",
      "Roasted in small batches. 12 oz whole bean — ask us to grind it for you in the barn."
    ),
  },
  {
    _id: "prod-stickers",
    title: "Lantern Sticker Pack",
    slug: "sticker-pack",
    price: 8,
    summary: "Five weatherproof vinyl stickers of the barn, the river, and the lantern.",
    image: { url: PHOTO.stickers, alt: "A pack of illustrated vinyl stickers" },
    gallery: [{ url: PHOTO.stickers, alt: "A pack of illustrated vinyl stickers" }],
    featured: false,
    soldOut: true,
    squareUrl: "",
    body: blocks(
      "Five weatherproof vinyl stickers — the barn, the river, the lantern, and two surprises. Stick them on your water bottle, laptop, or canoe.",
      "Currently sold out — more on the way. Add yourself to the newsletter to hear when they're back."
    ),
  },
];
