import React from "react";
import ServiceHero from "../components/service/ServiceHero";
import Marquee from "../components/marquee/Marquee";
import Testimonials from "../components/testimonials/Testimonials";
import FAQ from "../components/about/Faq";

export default function ServicePage() {
  return (
    <main>
      <ServiceHero />
      <Marquee/>
      <Testimonials/>
      <FAQ/>
    </main>
  );
}
