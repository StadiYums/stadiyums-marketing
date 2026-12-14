"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowIcon } from "./ArrowIcon";
import { buttonPrimary, buttonSoft, container } from "./styles";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#platform", label: "Platform" },
  { href: "/#venues", label: "Venues" },
  { href: "/#faq", label: "FAQ" },
];

function Wordmark() {
  return (
    <span className="text-xl font-extrabold tracking-[-0.03em] text-navy">
      Stadi<span className="text-orange">Yums</span>
    </span>
  );
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:font-bold focus:text-navy"
      >
        Skip to content
      </a>

      <div className={`${container} flex h-16 items-center justify-between gap-3`}>
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-h-11 items-center gap-2.5"
          aria-label="StadiYums home"
        >
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-line"
            priority
          />
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7 text-[15px] font-semibold">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={site.demoUrl} target="_blank" rel="noreferrer" className={`${buttonSoft} text-[15px]`}>
              Live demo ↗
            </a>
            <Link href="/demo/" className={`${buttonPrimary} min-h-11 px-5 text-[15px]`}>
              Get a demo
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/demo/" onClick={closeMenu} className={`${buttonPrimary} min-h-11 px-4 text-sm`}>
            Get a demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close main navigation" : "Open main navigation"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-surface text-navy hover:bg-line"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col justify-between overflow-y-auto border-t border-line bg-paper px-5 py-8 md:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="space-y-2">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-2xl px-4 py-3 text-2xl font-extrabold tracking-[-0.03em] text-navy hover:bg-surface"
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
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-2xl font-extrabold tracking-[-0.03em] text-orange-deep hover:bg-surface"
                >
                  <span>Live demo</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-8 space-y-6 border-t border-line pt-6">
            <Link href="/demo/" onClick={closeMenu} className={`${buttonPrimary} w-full min-h-14 text-base`}>
              <span>Get a demo for your venue</span>
              <ArrowIcon />
            </Link>
            <p className="text-center text-sm font-semibold text-muted">{site.tagline}</p>
          </div>
        </div>
      )}
    </header>
  );
}
