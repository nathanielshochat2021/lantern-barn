import { getEventSlugs, getProductSlugs } from "@/lib/content";

// Resolve the public base URL (custom domain in prod, Vercel URL otherwise).
function baseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export default async function sitemap() {
  const base = baseUrl();
  const now = new Date();

  const staticRoutes = ["", "/events", "/shop", "/visit", "/about", "/contact"].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "daily" : "weekly",
      priority: path === "" ? 1 : 0.7,
    })
  );

  const [eventSlugs, productSlugs] = await Promise.all([
    getEventSlugs(),
    getProductSlugs(),
  ]);

  const eventRoutes = eventSlugs.map((slug) => ({
    url: `${base}/events/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const productRoutes = productSlugs.map((slug) => ({
    url: `${base}/shop/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...eventRoutes, ...productRoutes];
}
