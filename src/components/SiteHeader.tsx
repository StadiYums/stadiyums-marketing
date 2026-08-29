"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowIcon } from "./ArrowIcon";

const links = [
  { href: "/#product", label: "Product" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#offerings", label: "Platform" },
  { href: "/#venues", label: "Venues" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on Escape key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cream/15 bg-navy text-cream shadow-xs">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-orange focus:px-4 focus:py-2 focus:text-navy font-display font-semibold uppercase tracking-wider"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-95"
          aria-label="StadiYums Home"
        >
          <Image
            src="/logo.png"
            alt="StadiYums Logo"
            width={38}
            height={38}
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-cream/20 shadow-xs"
            priority
          />
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-cream">
              Stadi<span className="text-orange">Yums</span>
            </span>
            <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/70">
              In-Seat Ordering
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex md:items-center md:gap-7">
          <ul className="flex items-center gap-7">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-on-navy)] transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-display text-xs font-semibold uppercase tracking-wider text-orange hover:text-orange-2"
              >
                Live Demo ↗
              </a>
            </li>
          </ul>

          <Link
            href="/demo/"
            className="inline-flex items-center bg-orange px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-orange-2"
          >
            Request Demo
          </Link>
        </nav>

        {/* Mobile Header Actions (Request Demo shortcut + Hamburger Toggle) */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/demo/"
            onClick={closeMenu}
            className="inline-flex items-center bg-orange px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-wider text-navy hover:bg-orange-2"
          >
            Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close main navigation" : "Open main navigation"}
            className="flex h-10 w-10 items-center justify-center border border-cream/20 bg-navy-2 text-cream hover:bg-navy-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange cursor-pointer"
          >
            {mobileMenuOpen ? (
              /* Close (X) Icon */
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger Icon */
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col justify-between bg-navy border-t border-cream/15 px-6 py-8 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 md:hidden"
        >
          {/* Navigation Links */}
          <div className="space-y-6">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-orange">
              Navigation Menu
            </p>
            <nav aria-label="Mobile Navigation Drawer">
              <ul className="space-y-4">
                {links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="block font-display text-2xl font-bold tracking-tight text-cream hover:text-orange py-1"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2 border-t border-cream/15">
                  <a
                    href={site.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={closeMenu}
                    className="flex items-center justify-between font-display text-lg font-bold uppercase tracking-wider text-orange hover:text-orange-2 py-2"
                  >
                    <span>Launch Live Demo</span>
                    <span>↗</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Bottom Action in Drawer */}
          <div className="mt-8 space-y-4 border-t border-cream/20 pt-6">
            <Link
              href="/demo/"
              onClick={closeMenu}
              className="flex w-full items-center justify-between bg-orange px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-navy hover:bg-orange-2 shadow-xs"
            >
              <span>Request a Venue Demo</span>
              <ArrowIcon />
            </Link>

            <div className="flex items-center gap-3 pt-2">
              <Image
                src="/logo.png"
                alt="StadiYums Logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full border border-cream/20"
              />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-cream">
                  Stadi<span className="text-orange">Yums</span>
                </p>
                <p className="text-[11px] text-cream/70">
                  {site.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}



