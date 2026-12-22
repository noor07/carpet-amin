"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import { collections } from "@/lib/rugs";

const navLinks = [
  { href: "/trade", label: "Trade" },
  { href: "/rug-placement-studio", label: "Placement Studio" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const instagramUrl = "https://www.instagram.com/houseofsundus/";
const email = "info@houseofsundus.com";

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}

export default function Header() {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 bg-[#c5b8a8] text-ink">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="shrink-0 leading-none">
          <Logo priority className="h-12 w-auto md:h-14 lg:h-11 xl:h-16" />
        </Link>

        <nav className="hidden items-center gap-4 whitespace-nowrap text-[12px] tracking-[0.15em] lg:flex xl:gap-6">
          <div
            className="relative"
            onMouseEnter={() => setCollectionsOpen(true)}
            onMouseLeave={() => setCollectionsOpen(false)}
          >
            <Link
              href="/collections"
              className="flex items-center gap-1 uppercase hover:text-ink/60"
            >
              Collections
              <svg width="9" height="6" viewBox="0 0 9 6" fill="none">
                <path
                  d="M1 1L4.5 5L8 1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </Link>
            {collectionsOpen && (
              <div className="absolute left-0 top-full w-56 border border-ink/15 bg-[#c5b8a8] py-2 text-ink shadow-md">
                {collections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/collections#${c.slug}`}
                    className="block px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] hover:bg-ink/10"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="uppercase hover:text-ink/60"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SUNDUS on Instagram"
            className="hover:text-ink/60"
          >
            <InstagramIcon />
          </a>
          <a
            href={`mailto:${email}`}
            aria-label={`Email ${email}`}
            className="hover:text-ink/60"
          >
            <MailIcon />
          </a>
          <Link
            href="/contact"
            className="whitespace-nowrap border border-ink/70 px-4 py-2.5 text-[11px] uppercase tracking-[0.15em] transition hover:bg-ink hover:text-white xl:px-6"
          >
            Inquiry
          </Link>
        </div>

        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            <path d="M0 1H22" stroke="currentColor" strokeWidth="1.4" />
            <path d="M0 8H22" stroke="currentColor" strokeWidth="1.4" />
            <path d="M0 15H22" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/15 bg-[#c5b8a8] px-6 pb-6 text-ink lg:hidden">
          <div className="flex flex-col gap-4 pt-4 text-[12px] uppercase tracking-[0.15em]">
            <Link href="/collections" onClick={() => setMobileOpen(false)}>
              Collections
            </Link>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-5 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <InstagramIcon />
                Instagram
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2">
                <MailIcon />
                Email
              </a>
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-fit border border-ink/70 px-6 py-2.5"
            >
              Inquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
