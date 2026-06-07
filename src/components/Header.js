"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const NAV = [
  { href: "/events", label: "Events" },
  { href: "/shop", label: "Shop" },
  { href: "/visit", label: "Visit" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b-2 border-bark/30 bg-cream/90 backdrop-blur-md">
      <div className="container-barn flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-md text-pine transition hover:text-moss"
          aria-label="Lantern Barn — home"
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition hover:bg-sand ${
                isActive(item.href) ? "text-pine" : "text-ink/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/visit" className="btn-primary ml-2 px-5 py-2.5 text-sm">
            Visit the Barn
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-pine md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-cream md:hidden"
        >
          <div className="container-barn flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-3 py-3 text-base font-medium transition hover:bg-sand ${
                  isActive(item.href) ? "text-pine" : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/visit" className="btn-primary mt-2">
              Visit the Barn
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
