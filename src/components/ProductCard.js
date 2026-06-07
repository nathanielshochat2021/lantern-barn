import Link from "next/link";
import Image from "next/image";
import { imageUrl, imageAlt } from "@/sanity/image";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }) {
  const img = imageUrl(product.image, 800);
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link href={`/shop/${product.slug}`} className="media-zoom relative block aspect-square">
        {img ? (
          <Image
            src={img}
            alt={imageAlt(product.image, product.title)}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-sand" />
        )}
        {product.soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-cream">
            Sold out
          </span>
        )}
        {product.featured && !product.soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-lantern px-3 py-1 text-xs font-semibold text-pine">
            Featured
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-pine">
          <Link href={`/shop/${product.slug}`} className="hover:text-moss">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink/70">{product.summary}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-clay">
            {formatPrice(product.price)}
          </span>
          <Link
            href={`/shop/${product.slug}`}
            className="text-sm font-semibold text-pine underline-offset-4 hover:underline"
          >
            View &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
