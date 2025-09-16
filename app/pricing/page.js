import React from "react";
import Pricing from "../components/pricing/Pricing";
import FAQ from "../components/about/Faq";

export default function PricingPage() {
  return (
    <main>
      <div className="pt-5">
        <Pricing />
        <FAQ/>
      </div>
    </main>
  );
}
