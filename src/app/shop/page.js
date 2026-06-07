import { getProducts } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Shop",
  description:
    "Vermont-made goods from the Lantern Barn maker shelf — mugs, candles, honey, coffee, totes, and more. Free local pickup at the barn.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="container-barn py-14 sm:py-20">
      <SectionHeading
        eyebrow="The maker shelf"
        title="Shop local goods"
        lead="A small, rotating shelf of things we love — made by hands around the valley. Free local pickup at the barn on every order."
        as="h1"
      />

      {products.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 card p-10 text-center">
          <p className="text-lg text-ink/70">
            The shelf is being restocked — check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
