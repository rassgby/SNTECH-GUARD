import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FormationsSensibilisation from "@/components/FormationsSensibilisation";
import Navigation from "@/components/Navigation";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Formation de vos équipes",
  description:
    "Des séminaires immersifs — WOOTU, BUUR, SUTURA, TERANGA — pour ancrer une culture de cybersécurité dans votre organisation et faire de vos équipes le premier rempart contre les cybermenaces.",
  alternates: {
    canonical: "/formation-de-vos-equipes",
  },
};

export default function FormationDeVosEquipesPage() {
  return (
    <>
      <Navigation />

      <section className="page-breadcrumb">
        <div className="page-breadcrumb-inner">
          {/* <Link href="/">← Retour à l'accueil</Link> */}
        </div>
      </section>

      <FormationsSensibilisation />
      <CTA />
      <Footer />
      <RevealOnScroll />
    </>
  );
}
