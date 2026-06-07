export default {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (R) => R.required() },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (R) => R.required(),
    },
    {
      name: "price",
      title: "Price (USD)",
      type: "number",
      validation: (R) => R.min(0),
    },
    { name: "summary", title: "Summary", type: "text", rows: 2 },
    {
      name: "body",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "image",
      title: "Main image",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
    },
    {
      name: "gallery",
      title: "More photos",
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
    {
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show on the home page featured row.",
      initialValue: false,
    },
    {
      name: "soldOut",
      title: "Sold out",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "squareUrl",
      title: "Square checkout link",
      type: "url",
      description:
        'Paste the item’s Square link to enable “Buy now”. Leave blank to show an “Ask to order” contact link.',
    },
  ],
  orderings: [
    {
      title: "Featured first",
      name: "featuredDesc",
      by: [
        { field: "featured", direction: "desc" },
        { field: "title", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "price", media: "image" },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle != null ? `$${subtitle}` : "",
      media,
    }),
  },
};
