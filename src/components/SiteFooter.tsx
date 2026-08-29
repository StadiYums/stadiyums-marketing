import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-navy bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="StadiYums Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-cream/20"
              />
              <span className="font-display text-2xl font-bold tracking-tight text-cream">
                Stadi<span className="text-orange">Yums</span>
              </span>
              <span className="bg-orange px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-navy">
                In-Seat Ordering
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-[color:var(--muted-on-navy)] leading-relaxed">
              {site.description}
            </p>
            <p className="mt-4 text-xs text-cream/70">
              Demo venues (such as Chukchansi Park) are used for software demonstration purposes only.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="grid grid-cols-2 gap-6 md:col-span-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Platform
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[color:var(--muted-on-navy)]">
                <li>
                  <Link href="/#product" className="hover:text-cream">
                    Product Overview
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-cream">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/#offerings" className="hover:text-cream">
                    Platform Features
                  </Link>
                </li>
                <li>
                  <Link href="/#venues" className="hover:text-cream">
                    For Venues
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                Actions & Legal
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[color:var(--muted-on-navy)]">
                <li>
                  <Link href="/demo/" className="hover:text-orange">
                    Request a Demo
                  </Link>
                </li>
                <li>
                  <a href={site.demoUrl} target="_blank" rel="noreferrer" className="text-cream hover:text-orange">
                    Launch Live Demo ↗
                  </a>
                </li>
                <li>
                  <Link href="/privacy/" className="hover:text-cream">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms/" className="hover:text-cream">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright rule */}
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-display uppercase tracking-widest text-[10px]">
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

