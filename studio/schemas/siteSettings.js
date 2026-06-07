// Singleton holding all the global site text, photos, hours, and contact info.
export default {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  // Hide the "create new" so there's only ever one of these (see deskStructure
  // in the Studio config). Editors just edit this single document.
  fields: [
    { name: "name", title: "Business name", type: "string" },
    {
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "Short phrase used in footer/meta.",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "1–2 sentences describing the barn (used on the home page & SEO).",
    },
    { name: "heroHeadline", title: "Hero headline", type: "string" },
    { name: "heroSubhead", title: "Hero subheading", type: "text", rows: 2 },
    {
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
    },
    { name: "address", title: "Address", type: "string" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "email", title: "Email", type: "string" },
    {
      name: "mapUrl",
      title: "Google Maps link",
      type: "url",
      description: "Link used by the “Get directions” buttons.",
    },
    { name: "instagram", title: "Instagram URL", type: "url" },
    { name: "facebook", title: "Facebook URL", type: "url" },
    {
      name: "hours",
      title: "Opening hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "day", title: "Day", type: "string" },
            {
              name: "open",
              title: "Hours",
              type: "string",
              description: 'e.g. "7:00 AM – 2:00 PM" or "Closed"',
            },
          ],
          preview: {
            select: { title: "day", subtitle: "open" },
          },
        },
      ],
    },
    {
      name: "gallery",
      title: "Photo gallery",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt text", type: "string" }],
        },
      ],
      options: { layout: "grid" },
    },
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
};
