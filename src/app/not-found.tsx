import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <h1 className="text-5xl font-extrabold tracking-[-0.04em] text-navy">Page not found</h1>
        <p className="mt-6 text-lg text-muted">The requested page does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-orange px-6 font-bold text-navy transition-colors hover:bg-orange-2"
        >
          Back to the homepage
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
