export default {
  name: "event",
  title: "Event",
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
      name: "startsAt",
      title: "Starts at",
      type: "datetime",
      validation: (R) => R.required(),
    },
    { name: "endsAt", title: "Ends at", type: "datetime" },
    { name: "location", title: "Location", type: "string" },
    {
      name: "recurring",
      title: "Recurring label",
      type: "string",
      description: 'Optional, e.g. "Every Sunday" or "First Friday monthly".',
    },
    {
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "Short blurb shown on cards and listings.",
    },
    {
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }],
      description: "Full event description (rich text).",
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt text", type: "string" }],
    },
    {
      name: "rsvpUrl",
      title: "RSVP / ticket URL",
      type: "url",
      description: "Leave blank to show an “Ask about this event” contact link.",
    },
  ],
  orderings: [
    {
      title: "Date, upcoming first",
      name: "startsAtAsc",
      by: [{ field: "startsAt", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "startsAt", media: "image" },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle
        ? new Date(subtitle).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "No date",
      media,
    }),
  },
};
