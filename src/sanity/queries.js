// GROQ queries used by the content layer when Sanity is connected.

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  name, tagline, description, heroHeadline, heroSubhead,
  heroImage, address, phone, email, mapUrl, instagram, facebook,
  hours[]{day, open},
  gallery[]{..., "alt": alt}
}`;

export const eventsQuery = `*[_type == "event"] | order(startsAt asc){
  _id, title, "slug": slug.current, startsAt, endsAt, location,
  recurring, summary, image, rsvpUrl
}`;

// Only future / ongoing events, for "upcoming" listings.
export const upcomingEventsQuery = `*[_type == "event" && (endsAt >= now() || startsAt >= now())] | order(startsAt asc){
  _id, title, "slug": slug.current, startsAt, endsAt, location,
  recurring, summary, image, rsvpUrl
}`;

export const eventBySlugQuery = `*[_type == "event" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, startsAt, endsAt, location,
  recurring, summary, body, image, rsvpUrl
}`;

export const eventSlugsQuery = `*[_type == "event" && defined(slug.current)].slug.current`;

export const productsQuery = `*[_type == "product"] | order(featured desc, title asc){
  _id, title, "slug": slug.current, price, summary,
  image, featured, soldOut, squareUrl
}`;

export const productBySlugQuery = `*[_type == "product" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, price, summary, body,
  image, gallery, featured, soldOut, squareUrl
}`;

export const productSlugsQuery = `*[_type == "product" && defined(slug.current)].slug.current`;
