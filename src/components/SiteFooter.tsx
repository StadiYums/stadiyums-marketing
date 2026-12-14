import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { container } from "./styles";

const linkClass = "text-on-navy transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-on-navy">
      <div className={`${container} pb-8 pt-16`}>
        <div className="flex flex-wrap justify-between gap-10">
          <div className="max-w-[26rem]">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full border border-navy-soft" />
              <span className="text-2xl font-extrabold tracking-[-0.03em] text-white">
                Stadi<span className="text-orange-2">Yums</span>
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed">{site.description}</p>
          </div>

          <div className="flex flex-wrap gap-x-20 gap-y-10 text-[15px]">
            <nav aria-label="Platform">
              <p className="font-bold text-white">Platform</p>
              <ul className="mt-3 space-y-3">
                <li><Link href="/#how-it-works" className={linkClass}>How it works</Link></li>
                <li><Link href="/#platform" className={linkClass}>Features</Link></li>
                <li><Link href="/#venues" className={linkClass}>Venues</Link></li>
                <li><Link href="/#faq" className={linkClass}>FAQ</Link></li>
              </ul>
            </nav>
            <nav aria-label="Get started">
              <p className="font-bold text-white">Get started</p>
              <ul className="mt-3 space-y-3">
                <li><Link href="/demo/" className={linkClass}>Get a demo</Link></li>
                <li><a href={site.demoUrl} target="_blank" rel="noreferrer" className={linkClass}>Live demo ↗</a></li>
                <li><Link href="/privacy/" className={linkClass}>Privacy policy</Link></li>
                <li><Link href="/terms/" className={linkClass}>Terms of service</Link></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-navy-soft pt-6 text-[13px]">
          <p>
            © {new Date().getFullYear()} {site.name}. Demo venues such as Chukchansi Park are used for software
            demonstration only.
          </p>
          <p className="font-extrabold text-orange-2">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
