import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { OperatorLedger } from "@/components/OperatorLedger";
import { PosStrip } from "@/components/PosStrip";
import { ReplySection } from "@/components/ReplyFolio";
import { SeatRouting } from "@/components/SeatRouting";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VenuesAppendix } from "@/components/VenuesAppendix";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <PosStrip />
        <HowItWorks />
        <SeatRouting />
        <OperatorLedger />
        <VenuesAppendix />
        <ReplySection />
      </main>
      <SiteFooter />
    </>
  );
}
