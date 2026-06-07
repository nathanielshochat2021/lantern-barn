/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Allowlist of remote image hosts.
    // - cdn.sanity.io: real images served from the Sanity CMS once connected.
    // - images.unsplash.com: sample/placeholder photos used before the CMS is wired up.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
