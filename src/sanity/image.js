// Image URL helper that works for BOTH:
//  1. Sanity image objects (when the CMS is connected), and
//  2. plain sample images shaped like { url, alt } (default state).
//
// Components can call urlForImage(img).width(1200).url() in either mode and get
// a usable URL back, so no component needs to know where the image came from.

import imageUrlBuilder from "@sanity/image-url";
import { sanityClient, sanityEnabled, projectId, dataset } from "./client";

const builder =
  sanityEnabled && sanityClient ? imageUrlBuilder(sanityClient) : null;

// A tiny chainable shim that mimics the @sanity/image-url builder API
// (.width().height().url()) but just returns the plain sample URL. This lets
// the same call sites work whether the image is a Sanity asset or sample data.
function plainBuilder(url) {
  const chain = {
    width: () => chain,
    height: () => chain,
    quality: () => chain,
    fit: () => chain,
    auto: () => chain,
    url: () => url,
  };
  return chain;
}

export function urlForImage(source) {
  if (!source) return plainBuilder("");

  // Sample content shape: { url: "https://..." }
  if (typeof source === "object" && typeof source.url === "string") {
    return plainBuilder(source.url);
  }

  // Real Sanity image object (has an asset ref). Requires a configured builder.
  if (builder && source?.asset) {
    return builder.image(source);
  }

  return plainBuilder("");
}

// Convenience: resolve a final URL string with sensible defaults in one call.
export function imageUrl(source, width = 1200) {
  if (!source) return "";
  try {
    return urlForImage(source).width(width).url() || "";
  } catch {
    return "";
  }
}

// Pull alt text from either shape.
export function imageAlt(source, fallback = "") {
  if (source && typeof source === "object" && source.alt) return source.alt;
  return fallback;
}

export { projectId, dataset };
