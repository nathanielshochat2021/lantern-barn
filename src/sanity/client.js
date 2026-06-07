// Env-gated Sanity client.
//
// The whole site is designed to render fully WITHOUT Sanity using built-in
// sample content (see src/lib/content.js). The moment the owner connects a
// Sanity project by setting NEXT_PUBLIC_SANITY_PROJECT_ID in the environment,
// real CMS data takes over automatically — no code changes required.

import { createClient } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

// True only when a project id is present. Used everywhere to decide whether to
// hit Sanity or fall back to sample content.
export const sanityEnabled = Boolean(projectId);

// The client is only created when configured; otherwise it stays null so we
// never accidentally make a request with an empty project id.
export const sanityClient = sanityEnabled
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true, // published, cacheable content — fine for a marketing site
      perspective: "published",
    })
  : null;
