import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-navy">Page Not Found</h1>
        <p className="mt-6 text-lg text-[color:var(--muted-on-cream)]">The requested page does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-10 inline-flex bg-orange px-5 py-3 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy hover:bg-orange-2"
        >
          Return to Homepage
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
