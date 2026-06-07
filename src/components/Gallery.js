import Image from "next/image";
import { imageUrl, imageAlt } from "@/sanity/image";

// Responsive photo gallery. `variant="strip"` renders a horizontally scrolling
// strip (used on the home page); default is a masonry-ish grid.
export default function Gallery({ images = [], variant = "grid" }) {
  if (!images.length) return null;

  if (variant === "strip") {
    return (
      <div className="flex snap-x gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((img, i) => {
          const url = imageUrl(img, 700);
          return (
            <div
              key={i}
              className="media-zoom relative aspect-[4/5] w-56 shrink-0 snap-start overflow-hidden rounded-2xl shadow-soft sm:w-64"
            >
              {url && (
                <Image
                  src={url}
                  alt={imageAlt(img, "Lantern Barn")}
                  fill
                  sizes="16rem"
                  className="object-cover"
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {images.map((img, i) => {
        const url = imageUrl(img, 800);
        return (
          <div
            key={i}
            className={`media-zoom relative overflow-hidden rounded-2xl shadow-soft ${
              i % 5 === 0 ? "aspect-square sm:row-span-2 sm:aspect-[3/4]" : "aspect-square"
            }`}
          >
            {url && (
              <Image
                src={url}
                alt={imageAlt(img, "Lantern Barn")}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
