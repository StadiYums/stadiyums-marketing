import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { OperatorLedger } from "@/components/OperatorLedger";
import { PosStrip } from "@/components/PosStrip";
import { ProductOverview } from "@/components/ProductFolio";
import { ReplySection } from "@/components/ReplyFolio";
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
        <ProductOverview />
        <OperatorLedger />
        <VenuesAppendix />
        <ReplySection />
      </main>
      <SiteFooter />
    </>
  );
}
