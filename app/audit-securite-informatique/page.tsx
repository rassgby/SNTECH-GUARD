import type { Metadata } from "next";
import Link from "next/link";
import AuditsSecurite from "@/components/AuditsSecurite";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Audit de sécurité informatique",
  description:
    "Trois niveaux d'audit de sécurité informatique — KANGABA, SANKORE, LAMAN — pour évaluer, sécuriser et renforcer votre système d'information selon la maturité de votre organisation. Cybersécurité au Sénégal.",
  alternates: {
    canonical: "/audit-securite-informatique",
  },
};

export default function AuditSecuriteInformatiquePage() {
  return (
    <>
      <Navigation />

      <section className="page-breadcrumb">
        <div className="page-breadcrumb-inner">
          {/* <Link href="/">← Retour à l'accueil</Link> */}
        </div>
      </section>

      <AuditsSecurite />
      <CTA />
      <Footer />
      <RevealOnScroll />
    </>
  );
}
