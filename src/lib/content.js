// Single content layer for the whole site.
//
// Every page imports from here and never talks to Sanity or sample data
// directly. When Sanity is configured (NEXT_PUBLIC_SANITY_PROJECT_ID set), these
// functions fetch live CMS data; otherwise they return the built-in sample
// content so the site renders complete out of the box. Switching is automatic
// once env vars are added — no component changes required.

import { sanityClient, sanityEnabled } from "@/sanity/client";
import {
  siteSettingsQuery,
  eventsQuery,
  upcomingEventsQuery,
  eventBySlugQuery,
  eventSlugsQuery,
  productsQuery,
  productBySlugQuery,
  productSlugsQuery,
} from "@/sanity/queries";
import {
  sampleSiteSettings,
  sampleEvents,
  sampleProducts,
} from "./sample-content";
import { isUpcoming } from "./format";

// Light revalidation so CMS edits appear within ~60s without a redeploy.
const fetchOptions = { next: { revalidate: 60 } };

async function sanityFetch(query, params = {}) {
  if (!sanityEnabled || !sanityClient) return null;
  try {
    return await sanityClient.fetch(query, params, fetchOptions);
  } catch (err) {
    // If a CMS request fails, degrade gracefully to sample content rather than
    // breaking the page.
    console.error("[content] Sanity fetch failed, using sample content:", err);
    return null;
  }
}

export async function getSiteSettings() {
  const data = await sanityFetch(siteSettingsQuery);
  return data || sampleSiteSettings;
}

export async function getEvents() {
  const data = await sanityFetch(eventsQuery);
  return data && data.length ? data : sampleEvents;
}

export async function getUpcomingEvents(limit) {
  const data = await sanityFetch(upcomingEventsQuery);
  let events = data && data.length ? data : sampleEvents.filter(isUpcoming);
  // Safety net for sample mode: ensure ascending order.
  events = [...events].sort(
    (a, b) => new Date(a.startsAt) - new Date(b.startsAt)
  );
  return typeof limit === "number" ? events.slice(0, limit) : events;
}

export async function getEventBySlug(slug) {
  const data = await sanityFetch(eventBySlugQuery, { slug });
  if (data) return data;
  return sampleEvents.find((e) => e.slug === slug) || null;
}

export async function getEventSlugs() {
  const data = await sanityFetch(eventSlugsQuery);
  if (data && data.length) return data;
  return sampleEvents.map((e) => e.slug);
}

export async function getProducts() {
  const data = await sanityFetch(productsQuery);
  return data && data.length ? data : sampleProducts;
}

export async function getFeaturedProducts(limit = 3) {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured);
  const list = featured.length ? featured : products;
  return list.slice(0, limit);
}

export async function getProductBySlug(slug) {
  const data = await sanityFetch(productBySlugQuery, { slug });
  if (data) return data;
  return sampleProducts.find((p) => p.slug === slug) || null;
}

export async function getProductSlugs() {
  const data = await sanityFetch(productSlugsQuery);
  if (data && data.length) return data;
  return sampleProducts.map((p) => p.slug);
}
