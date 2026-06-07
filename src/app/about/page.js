import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/content";
import { imageUrl, imageAlt } from "@/sanity/image";
import SectionHeading from "@/components/SectionHeading";
import Gallery from "@/components/Gallery";

export const metadata = {
  title: "About",
  description:
    "The story of Lantern Barn — a restored post-and-beam barn on the Ottauquechee River, reborn as a community gathering space in Bridgewater, Vermont.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const site = await getSiteSettings();
  const hero = imageUrl(site.gallery?.[0], 1600) || imageUrl(site.heroImage, 1600);

  return (
    <div className="py-14 sm:py-20">
      <div className="container-barn">
        <SectionHeading
          eyebrow="Our story"
          title="An old barn, a living river, a new gathering place."
          lead="Lantern Barn began with a leaning post-and-beam barn and a stretch of the Ottauquechee that locals had loved for generations."
          as="h1"
        />

        {hero && (
          <div className="media-zoom relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
            <Image
              src={hero}
              alt={imageAlt(site.gallery?.[0], "The restored Lantern Barn beside the river")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1100px"
              className="object-cover"
            />
          </div>
        )}

        <div className="prose-barn mx-auto mt-12 max-w-3xl">
          <p>
            The barn had stood by the river for more than a century — hand-hewn
            beams, wide pine boards, and the kind of quiet that only an old
            building holds. When we found it, the roof sagged and the swallows
            had taken over, but the bones were beautiful. We decided the only
            right thing to do was bring it back to life.
          </p>
          <p>
            Restoring a post-and-beam barn is slow, careful work. We saved every
            beam we could, opened the big doors to the water, and strung the
            rafters with warm lanterns — the ones that gave the place its name.
            What had been a working barn became something the valley had been
            missing: a warm, welcoming room where neighbors and travelers can
            sit down together.
          </p>
          <h2>Why a community space?</h2>
          <p>
            Good coffee was the start, but it was never really the point. The
            point is the people — the regulars who claim the same chair every
            morning, the kids racing to the puzzle table, the musicians who fill
            the rafters on open-mic night, the makers whose candles and honey
            line our shelves. Lantern Barn is built to bring them together and to
            keep a little money circulating right here in Bridgewater.
          </p>
          <p>
            Come for a cortado on the deck, stay for whatever happens next. The
            river&apos;s right there, the light is always changing, and there&apos;s
            a seat with your name on it.
          </p>
        </div>

        {site.gallery?.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold text-pine">Around the barn</h2>
            <div className="mt-8">
              <Gallery images={site.gallery} variant="grid" />
            </div>
          </section>
        )}

        {/* Warm CTA */}
        <section className="mt-16 overflow-hidden rounded-3xl bg-moss px-6 py-12 text-center text-cream shadow-card sm:px-12">
          <h2 className="text-3xl font-semibold">Pull up a chair.</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/85">
            The kettle&apos;s on and the river&apos;s running. Come see the barn
            for yourself.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/visit" className="btn-primary">Visit the Barn</Link>
            <Link href="/events" className="btn-ghost-light">See what&apos;s on</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
