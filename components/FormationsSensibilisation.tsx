"use client";

import React, { useState } from "react";

function IconShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconCert() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function IconCloud() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function IconAlert() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4l3 3" />
    </svg>
  );
}

const iconMap: Record<string, React.FC> = {
  shield: IconShield,
  cert: IconCert,
  cloud: IconCloud,
  alert: IconAlert,
};

type Formation = {
  num: string;
  title: string;
  desc: string;
  duration: string;
  type: string;
  level: string;
  iconKey: string;
  iconBg: string;
  iconColor: string;
  programme: string[];
  prerequis: string[];
  format: string;
  groupe: string;
};

const formations: Formation[] = [
  {
    num: "01",
    title: "CEH — Certified Ethical Hacker",
    desc: "Apprenez à penser comme un hacker pour mieux défendre vos systèmes. Formation pratique sur les vulnérabilités réseaux et applications web.",
    duration: "5 jours",
    type: "Certifiant",
    level: "Avancé",
    iconKey: "shield",
    iconBg: "#E0F2FE",
    iconColor: "#0C447C",
    programme: [
      "Reconnaissance et footprinting",
      "Scanning de réseaux et énumération",
      "Exploitation de vulnérabilités web",
      "Post-exploitation et pivoting",
      "Rédaction de rapport d'audit",
    ],
    prerequis: [
      "2 ans d'expérience IT minimum",
      "Connaissances réseau (TCP/IP)",
      "Passage examen EC-Council inclus",
      "Certification reconnue mondialement",
    ],
    format: "Présentiel / Distanciel",
    groupe: "12 max",
  },
  {
    num: "02",
    title: "ISO 27001 Lead Implementer",
    desc: "Maîtrisez la mise en œuvre d'un Système de Management de la Sécurité de l'Information (SMSI) conforme à la norme ISO 27001.",
    duration: "3 jours",
    type: "Management",
    level: "Expert",
    iconKey: "cert",
    iconBg: "#EEEDFE",
    iconColor: "#3C3489",
    programme: [
      "Principes et cadre ISO 27001",
      "Analyse des risques (méthode EBIOS)",
      "Mise en place du SMSI",
      "Audit interne et amélioration continue",
      "Préparation à la certification",
    ],
    prerequis: [
      "Expérience en gestion IT ou sécurité",
      "Notions de gouvernance SI",
      "Certification PECB/IRCA incluse",
      "Valide 3 ans, renouvelable",
    ],
    format: "Présentiel",
    groupe: "10 max",
  },
  {
    num: "03",
    title: "Sécurité des Architectures Cloud",
    desc: "Sécurisez vos environnements AWS, Azure et GCP. Bonnes pratiques de configuration, gestion des identités (IAM) et surveillance réseau.",
    duration: "4 jours",
    type: "Technique",
    level: "Intermédiaire",
    iconKey: "cloud",
    iconBg: "#E1F5EE",
    iconColor: "#085041",
    programme: [
      "Modèle de responsabilité partagée",
      "IAM avancé (AWS, Azure, GCP)",
      "Sécurisation réseau et VPC",
      "Chiffrement et gestion des clés",
      "Monitoring et détection d'intrusion",
    ],
    prerequis: [
      "Bases en administration cloud",
      "Connaissance d'au moins 1 CSP",
      "Attestation de compétences",
      "Labs pratiques sur sandbox",
    ],
    format: "Présentiel / Distanciel",
    groupe: "8 max",
  },
  {
    num: "04",
    title: "Réponse à Incident & Forensics",
    desc: "Soyez prêt à réagir en cas d'attaque : procédures de confinement, analyse des traces (forensics) et remédiation du système.",
    duration: "3 jours",
    type: "SecOps",
    level: "Avancé",
    iconKey: "alert",
    iconBg: "#FCEBEB",
    iconColor: "#791F1F",
    programme: [
      "Méthodologie NIST de réponse",
      "Confinement et éradication",
      "Collecte de preuves numériques",
      "Analyse forensique (mémoire, disque)",
      "Rédaction de rapport d'incident",
    ],
    prerequis: [
      "Expérience SOC ou admin système",
      "Bases en analyse réseau",
      "Attestation de compétences",
      "Cas pratiques sur incidents réels",
    ],
    format: "Présentiel",
    groupe: "10 max",
  },
];

export default function FormationsSensibilisation() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setActiveIdx(activeIdx === idx ? null : idx);
  };

  return (
    <section className="fs-section" id="formations">
      <div className="fs-inner">
        <div className="fs-header">
          <div className="section-tag">Catalogue</div>
          <h2 className="fs-headline">
            Formations de <span className="blue">sensibilisation</span>.
          </h2>
          <p className="fs-intro">
            Des programmes intensifs pour les professionnels IT souhaitant
            maîtriser la cybersécurité et obtenir des certifications reconnues.
            Cliquez sur une formation pour voir le programme complet.
          </p>
        </div>

        <div className="fs-list">
          {formations.map((f, idx) => {
            const IconComponent = iconMap[f.iconKey];
            return (
              <div
                key={f.num}
                className={`fs-item${activeIdx === idx ? " fs-active" : ""}`}
              >
                <div className="fs-item-header" onClick={() => toggle(idx)}>
                  <span className="fs-num">{f.num}</span>
                  <div
                    className="fs-icon-wrap"
                    style={{ background: f.iconBg, color: f.iconColor }}
                  >
                    {IconComponent && <IconComponent />}
                  </div>
                  <div className="fs-item-text">
                    <div className="fs-item-name">{f.title}</div>
                    <div className="fs-meta">
                      <span className="fs-badge fs-badge-dur">{f.duration}</span>
                      <span className="fs-badge fs-badge-type">{f.type}</span>
                      <span className="fs-badge fs-badge-lvl">{f.level}</span>
                    </div>
                  </div>
                  <svg className="fs-chevron" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 7.5L10 12.5L15 7.5" />
                  </svg>
                </div>

                <div className="fs-body">
                  <div className="fs-body-inner">
                    <p className="fs-item-desc">{f.desc}</p>

                    <div className="fs-content-grid">
                      <div>
                        <div className="fs-col-label">Programme</div>
                        <ul className="fs-col-list">
                          {f.programme.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="fs-col-label">
                          Prérequis &amp; certification
                        </div>
                        <ul className="fs-col-list">
                          {f.prerequis.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <div className="fs-details">
                          <div className="fs-detail">
                            <strong>Format :</strong> {f.format}
                          </div>
                          <div className="fs-detail">
                            <strong>Groupe :</strong> {f.groupe}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="fs-cta-row">
                      <a href="#contact" className="btn btn-primary">
                        Demander le programme
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
