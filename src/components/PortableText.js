// Renders Sanity Portable Text (and our sample blocks, which share the shape).
import { PortableText as PT } from "@portabletext/react";

const components = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-lantern pl-4 italic text-ink/70">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
};

export default function PortableText({ value }) {
  if (!value) return null;
  return (
    <div className="prose-barn">
      <PT value={value} components={components} />
    </div>
  );
}
