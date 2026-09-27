"use client";

import { useState } from "react";

interface FormationPack {
  id: string;
  badge: string;
  category: "all" | "teams" | "executives" | "immersive";
  title: string;
  meaning: string;
  subtitle: string;
  duration: string;
  audience: string;
  desc: string;
  featured?: boolean;
  tagline: string;
  rings: number;
  ringVariant?: "star";
  tags: string[];
  modules: { title: string; desc: string }[];
  tarif: string;
}

export default function FormationsSensibilisation() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const formations: FormationPack[] = [
    {
      id: "wootu",
      badge: "Pack Initial",
      category: "teams",
      title: "WOOTU",
      meaning: "Protection & Vigilance",
      subtitle: "Sensibilisation, tout niveau",
      duration: "3 Jours",
      audience: "Entreprises · Administrations · Tous collaborateurs",
      desc: "Trois journées immersives pour comprendre les menaces numériques du quotidien, adopter les bons réflexes et développer une culture de sécurité durable.",
      tagline: "Ancrez les réflexes essentiels de cybersécurité",
      rings: 1,
      tags: ["Phishing", "Hygiène numérique", "Mots de passe", "Procédures d'urgence"],
      modules: [
        { title: "Jour 1", desc: "Panorama des cybermenaces actuelles et principes de l'hygiène numérique" },
        { title: "Jour 2", desc: "Détections de phishing ciblé, ingénierie sociale & protection des identités" },
        { title: "Jour 3", desc: "Ateliers pratiques, simulations d'incidents et délivrance des attestations" }
      ],
      tarif: "Sur devis · Inscription par participant",
    },
    {
      id: "buur",
      badge: "Pack Executive",
      category: "executives",
      title: "BUUR",
      meaning: "Leadership & Gouvernance",
      subtitle: "Managers & Décideurs",
      duration: "3 à 5 Jours",
      audience: "Comités de Direction · Cadres dirigeants · Managers",
      desc: "Approche stratégique et juridique avec études de cas réels, simulation de crise cyber et éclairage réglementaire approfondi (NIS2, RGPD, loi CDP).",
      tagline: "Pilotez la cybersécurité comme un levier stratégique",
      rings: 2,
      tags: ["Risques stratégiques", "Conformité NIS2 / RGPD", "Gestion de crise", "Wargame d'entreprise"],
      modules: [
        { title: "Module 1", desc: "Risques cyber stratégiques et impact sur la valeur de l'entreprise" },
        { title: "Module 2", desc: "Cadres réglementaires (NIS2, RGPD, Normes internationales)" },
        { title: "Module 3", desc: "Wargame d'entreprise & simulation d'une cyber-attaque majeure" }
      ],
      tarif: "Sur devis · Inscription par participant",
    },
    {
      id: "sutura",
      badge: "Pack Red-Team Human",
      category: "teams",
      title: "SUTURA",
      meaning: "Discrétion & Terrain",
      subtitle: "Menaces & Ingénierie Sociale",
      duration: "3 Jours",
      audience: "Équipes exposées · Service IT & RH · Métiers clés",
      desc: "Séminaire axé sur les vecteurs d'attaque humains : phishing sur-mesure, manipulation psychologique, prétextage et tests de résistance terrain.",
      tagline: "Déjouez la manipulation humaine et le piège du social engineering",
      rings: 3,
      tags: ["Spear-phishing", "Ingénierie sociale", "Prétextage", "Tests d'intrusion humaine"],
      modules: [
        { title: "Jour 1", desc: "Analyse comportementale et vecteurs d'attaque par ingénierie sociale" },
        { title: "Jour 2", desc: "Exercices de simulation grandeur nature (Phishing & Smishing ciblé)" },
        { title: "Jour 3", desc: "Débriefing tactique, identification des failles et plan de défense" }
      ],
      tarif: "Sur devis · Inscription par participant",
    },
    {
      id: "teranga",
      badge: "Pack Le Plus Complet",
      category: "immersive",
      featured: true,
      title: "TERANGA",
      meaning: "Excellence & Immersion",
      subtitle: "Formation Intensive & Immersive",
      duration: "7 Jours",
      audience: "Entreprises & Institutions · Format Haute Performance",
      desc: "Une semaine complète dédiée à la cybersécurité globale : sensibilisation, gouvernance d'entreprise, simulations intensives et plan stratégique.",
      tagline: "Faites de vos collaborateurs la première ligne de défense de votre organisation",
      rings: 3,
      ringVariant: "star",
      tags: ["Sensibilisation intensive", "Ingénierie sociale", "Gouvernance", "Plan d'action sur-mesure"],
      modules: [
        { title: "Phase 1 (J1-J2)", desc: "Sensibilisation intensive et hygiène cyber globale" },
        { title: "Phase 2 (J3-J5)", desc: "Mises en situation d'ingénierie sociale et gouvernance" },
        { title: "Phase 3 (J6-J7)", desc: "Simulation de crise d'entreprise et restitution du plan d'action" }
      ],
      tarif: "Sur devis · Tarif préférentiel semaine",
    },
  ];

  const renderRings = (count: number, variant?: "star") => {
    const radii = [26, 18, 10].slice(0, count);
    return (
      <svg width="30" height="30" viewBox="0 0 60 60" fill="none">
        {radii.map((r, i) => (
          <circle
            key={r}
            cx="30"
            cy="30"
            r={r}
            stroke="currentColor"
            strokeWidth={i === 0 ? 3 : 2.5}
          />
        ))}
        {variant === "star" ? (
          <path
            d="M30 23 L32.1 27.6 L37.1 28.3 L33.5 31.7 L34.4 36.7 L30 34.3 L25.6 36.7 L26.5 31.7 L22.9 28.3 L27.9 27.6 Z"
            fill="currentColor"
          />
        ) : (
          <circle cx="30" cy="30" r={count >= 3 ? 3.5 : count === 2 ? 5 : 6} fill="currentColor" />
        )}
      </svg>
    );
  };

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <section className="fs-section" id="formations">
      <div className="fs-inner">
        {/* Header section */}
        <div className="fs-header">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Catalogue de Formations
          </div>
          <h2 className="fs-headline">
            Nos Packs de <span className="gold">Formation & Sensibilisation</span>.
          </h2>
          <p className="fs-intro">
            Des parcours immersifs, adaptés à chaque niveau de l&apos;organisation, pour faire de vos collaborateurs votre plus forte ligne de défense.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="fc-grid">
          {formations.map((f) => {
            const isExpanded = expandedCard === f.id;
            return (
              <div
                key={f.id}
                className={`fc-card ${f.featured ? "fc-featured" : ""}`}
              >
                {/* Duration */}
                <div className="fc-card-top">
                  <div className="fc-duration-pill">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{f.duration}</span>
                  </div>
                </div>

                {/* Main Card Header */}
                <div className="fc-card-header">
                  <div className={`fc-icon-wrapper ${f.featured ? "fc-icon-featured" : ""}`}>
                    {renderRings(f.rings, f.ringVariant)}
                  </div>
                  <div>
                    <div className="fc-kicker">{f.badge}</div>
                    <h3 className="fc-title">{f.title}</h3>
                    <p className="fc-pack-meaning">{f.meaning}</p>
                    <p className="fc-subtitle">{f.subtitle}</p>
                  </div>
                </div>

                {/* Audience Pill */}
                <div className="fc-audience-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>{f.audience}</span>
                </div>

                {/* Description */}
                <p className="fc-desc">{f.desc}</p>

                {/* Key highlights as pills */}
                <div className="fc-tags-row">
                  {f.tags.map((tag) => (
                    <span className="fc-tag-pill" key={tag}>{tag}</span>
                  ))}
                </div>

                {/* Accordion expand for full module schedule */}
                <div className="fc-lire-plus">
                  <button
                    className="fc-toggle-circle"
                    onClick={() => toggleExpand(f.id)}
                    aria-expanded={isExpanded}
                  >
                    <span className="fc-toggle-icon">{isExpanded ? "–" : "+"}</span>
                    <span>{isExpanded ? "Masquer le programme" : "Lire plus — voir le programme détaillé"}</span>
                  </button>

                  {isExpanded && (
                    <div className="fc-parcours-grid">
                      {f.modules.map((m, idx) => (
                        <div key={idx} className="fc-parcours-item">
                          <span className="fc-parcours-num">{String(idx + 1).padStart(2, "0")}</span>
                          <span>
                            <strong>{m.title}</strong> — {m.desc}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="fc-footer">
                  <div className="fc-tarif-box">
                    <span className="fc-tarif-label">Tarification</span>
                    <span className="fc-tarif-val">{f.tarif}</span>
                  </div>

                  <a href="#contact" className="fc-btn">
                    <span>Demander le devis</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
