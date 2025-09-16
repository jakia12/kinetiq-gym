import AboutHero from "../components/about/AboutHero";
import FAQ from "../components/about/Faq";
import Statistics from "../components/about/Statistics";
import Marquee from "../components/marquee/Marquee";
import Testimonials from "../components/testimonials/Testimonials";
import WhyUs from "../components/whyUs/WhyUs";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Statistics/>
      <WhyUs />
      <Marquee />
      <Testimonials />
      <FAQ/>
    </main>
  );
}
