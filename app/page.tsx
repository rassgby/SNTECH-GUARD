import Approach from "@/components/Approach";
import CTA from "@/components/CTA";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Navigation from "@/components/Navigation";
import RevealOnScroll from "@/components/RevealOnScroll";
import Services from "@/components/Services";
import StatusBar from "@/components/StatusBar";

export default function Home() {
  return (
    <>
      <StatusBar />
      <Navigation />
      <Hero />
      <Divider />
      <Services />
      <Mission />
      <Approach />
      <CTA />
      <Footer />
      <RevealOnScroll />
    </>
  );
}
