import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, getProductSlugs } from "@/lib/content";
import { imageUrl, imageAlt } from "@/sanity/image";
import { formatPrice } from "@/lib/format";
import PortableText from "@/components/PortableText";

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Product not found" };
  const og = imageUrl(product.image, 1200);
  return {
    title: product.title,
    description: product.summary,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: product.title,
      description: product.summary,
      images: og ? [{ url: og, width: 1200, height: 630 }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  // Build the photo set: gallery if present, else the primary image.
  const photos =
    product.gallery && product.gallery.length
      ? product.gallery
      : product.image
      ? [product.image]
      : [];

  return (
    <article className="container-barn py-10 sm:py-14">
      <Link href="/shop" className="text-sm font-semibold text-pine hover:text-moss">
        &larr; Back to shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Photos */}
        <div>
          <div className="media-zoom relative aspect-square overflow-hidden rounded-3xl shadow-card">
            {photos[0] && imageUrl(photos[0], 1200) ? (
              <Image
                src={imageUrl(photos[0], 1200)}
                alt={imageAlt(photos[0], product.title)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-sand" />
            )}
          </div>
          {photos.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {photos.slice(0, 4).map((p, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={imageUrl(p, 400)}
                    alt={imageAlt(p, `${product.title} photo ${i + 1}`)}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details + buy */}
        <div className="lg:py-4">
          <h1 className="text-3xl font-semibold text-pine sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-clay">
            {formatPrice(product.price)}
          </p>
          <p className="mt-5 text-lg text-ink/75">{product.summary}</p>

          {/* Buy now (Square link) with graceful fallbacks. */}
          <div className="mt-7">
            {product.soldOut ? (
              <div className="rounded-2xl bg-sand px-5 py-4 text-center">
                <p className="font-semibold text-ink/70">Sold out for now</p>
                <Link
                  href="/contact?topic=Order"
                  className="mt-1 inline-block text-sm font-semibold text-clay underline"
                >
                  Ask to be notified when it&apos;s back
                </Link>
              </div>
            ) : product.squareUrl ? (
              <a
                href={product.squareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                Buy now
              </a>
            ) : (
              // No Square link configured yet — let people order by contacting us.
              <Link href="/contact?topic=Order" className="btn-primary w-full sm:w-auto">
                Ask to order
              </Link>
            )}
            <p className="mt-3 text-sm text-ink/60">
              🛍️ Free local pickup at the barn.
              {!product.soldOut && !product.squareUrl
                ? " Online checkout coming soon."
                : ""}
            </p>
          </div>

          {product.body && (
            <div className="mt-8 border-t border-ink/10 pt-8">
              <PortableText value={product.body} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
