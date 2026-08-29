import { DealSpread } from "@/components/DealSpread";
import { HowItWorks } from "@/components/HowItWorks";
import { OperatorLedger } from "@/components/OperatorLedger";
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
        <DealSpread />
        <ProductOverview />
        <HowItWorks />
        <OperatorLedger />
        <VenuesAppendix />
        <ReplySection />
      </main>
      <SiteFooter />
    </>
  );
}

