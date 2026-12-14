import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { PosStrip } from "@/components/PosStrip";
import { Promises } from "@/components/Promises";
import { ReplySection } from "@/components/ReplyFolio";
import { SeatRouting } from "@/components/SeatRouting";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Venues } from "@/components/Venues";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <PosStrip />
        <HowItWorks />
        <SeatRouting />
        <Features />
        <Promises />
        <Venues />
        <Faq />
        <ReplySection />
      </main>
      <SiteFooter />
    </>
  );
}
