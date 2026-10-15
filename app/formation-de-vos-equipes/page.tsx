import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import FormationsSensibilisation from "@/components/FormationsSensibilisation";
import Navigation from "@/components/Navigation";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Formation de vos équipes",
  description:
    "9 packs de formation — WOOTU, BUUR, SUTURA, TERANGA, FANGA, YOON, PALO ALTO, XAM-XAM, KILIFA — et formations par marque (Cisco, Fortinet, Palo Alto Networks, Microsoft, F5, ISO/IEC 27001…) pour ancrer une culture de cybersécurité et monter vos équipes en compétences.",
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
      <Footer />
      <RevealOnScroll />
    </>
  );
}
