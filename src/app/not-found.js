import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container-barn flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Logo showWordmark={false} className="text-pine [&_svg]:h-16 [&_svg]:w-auto" />
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-clay">
        404 — Lost by the river
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-pine sm:text-5xl">
        This trail doesn&apos;t lead anywhere.
      </h1>
      <p className="mt-4 max-w-md text-lg text-ink/70">
        The page you&apos;re looking for has wandered off. Let&apos;s get you
        back to the barn.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">Back home</Link>
        <Link href="/events" className="btn-secondary">See what&apos;s on</Link>
      </div>
    </div>
  );
}
