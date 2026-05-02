import Approach from "@/components/Approach";
import CTA from "@/components/CTA";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import RevealOnScroll from "@/components/RevealOnScroll";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Divider />
      <Services />
      <Approach />
      <CTA />
      <Footer />
      <RevealOnScroll />
    </>
  );
}
