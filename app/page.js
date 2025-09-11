// app/page.js
import AboutSection from "./components/about/AboutSection";
import Banner from "./components/hero/Banner";
import Marquee from "./components/marquee/Marquee";
import Pricing from "./components/pricing/Pricing";
import Process from "./components/process/Process";
import ServiceSection from "./components/service/ServiceSection";
import Testimonials from "./components/testimonials/Testimonials";
import WhyUs from "./components/whyUs/WhyUs";

export default function HomePage() {
  return (
    <main className="main">
      <Banner />
      <AboutSection />
      <ServiceSection />
      <Process />
      <WhyUs />
      <Marquee />
      <Testimonials />
      <Pricing />
    </main>
  );
}
