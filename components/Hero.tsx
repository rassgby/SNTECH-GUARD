"use client";

import { useEffect, useState } from "react";

/* ============================================================
   VISUELS — 4 artefacts africains dorés qui tournent
   ============================================================ */

function Spear() {
  return (
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="hero-art">
      <defs>
        <linearGradient id="sp-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7d8" />
          <stop offset="35%" stopColor="#f0d98a" />
          <stop offset="65%" stopColor="#c9a14a" />
          <stop offset="100%" stopColor="#3d2810" />
        </linearGradient>
        <linearGradient id="sp-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3d2810" />
          <stop offset="50%" stopColor="#c9a14a" />
          <stop offset="100%" stopColor="#1a0e02" />
        </linearGradient>
        <linearGradient id="sp-grip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a0e02" />
          <stop offset="50%" stopColor="#5a3f10" />
          <stop offset="100%" stopColor="#1a0e02" />
        </linearGradient>
        <filter id="sp-shadow">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <g>
        {/* Lame haute */}
        <path
          d="M 300 30 C 326 80, 332 140, 322 220 L 300 244 L 278 220 C 268 140, 274 80, 300 30 Z"
          fill="url(#sp-blade)" stroke="#7a5618" strokeWidth="0.8"
        />
        <line x1="300" y1="42" x2="300" y2="240" stroke="#3d2810" strokeWidth="0.9" opacity="0.55" />

        {/* Soie + bague */}
        <rect x="294" y="244" width="12" height="12" fill="#a47e29" />
        <rect x="286" y="256" width="28" height="8" rx="2" fill="#c9a14a" stroke="#7a5618" strokeWidth="0.6" />

        {/* Plumes / tassels */}
        <g stroke="#a47e29" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.9">
          <path d="M 290 268 Q 268 280 248 300" />
          <path d="M 292 274 Q 270 290 250 312" opacity="0.7" />
          <path d="M 310 268 Q 332 280 352 300" />
          <path d="M 308 274 Q 330 290 350 312" opacity="0.7" />
        </g>

        {/* Hampe */}
        <rect x="294" y="280" width="12" height="240" fill="url(#sp-wood)" rx="2" />

        {/* Bandes */}
        <g fill="#1a0e02">
          <rect x="290" y="320" width="20" height="3" />
          <rect x="290" y="326" width="20" height="2" opacity="0.6" />
          <rect x="290" y="450" width="20" height="3" />
          <rect x="290" y="456" width="20" height="2" opacity="0.6" />
        </g>

        {/* Grip cuir */}
        <rect x="288" y="358" width="24" height="68" fill="url(#sp-grip)" rx="3" />
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i}
            x1="288" y1={368 + i * 9}
            x2="312" y2={372 + i * 9}
            stroke="#000" strokeWidth="0.8" opacity="0.55"
          />
        ))}
        <line x1="288" y1="392" x2="312" y2="392" stroke="#c9a14a" strokeWidth="1.2" />

        {/* Talon + pointe basse */}
        <rect x="286" y="520" width="28" height="8" rx="2" fill="#c9a14a" stroke="#7a5618" strokeWidth="0.6" />
        <path d="M 294 528 L 306 528 L 302 580 L 300 590 L 298 580 Z" fill="url(#sp-blade)" stroke="#7a5618" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

function Shield() {
  return (
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="hero-art">
      <defs>
        <radialGradient id="sh-hide" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7d8" />
          <stop offset="55%" stopColor="#e7d49b" />
          <stop offset="100%" stopColor="#7a5618" />
        </radialGradient>
        <linearGradient id="sh-boss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7d8" />
          <stop offset="50%" stopColor="#c9a14a" />
          <stop offset="100%" stopColor="#3d2810" />
        </linearGradient>
      </defs>

      {/* Anneau pointillé externe */}
      <circle cx="300" cy="300" r="278" fill="none" stroke="#c9a14a" strokeWidth="1" strokeDasharray="2 7" opacity="0.65" />

      {/* Corps du bouclier */}
      <circle cx="300" cy="300" r="244" fill="url(#sh-hide)" stroke="#a47e29" strokeWidth="1.8" />

      {/* Rayons radiaux */}
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`r${i}`}
          x1="300" y1="62" x2="300" y2="84"
          stroke="#7a5618" strokeWidth="1.4"
          transform={`rotate(${i * 15} 300 300)`}
          opacity={i % 3 === 0 ? 1 : 0.45}
        />
      ))}

      <circle cx="300" cy="300" r="200" fill="none" stroke="#7a5618" strokeWidth="1.2" strokeDasharray="6 5" opacity="0.6" />

      {/* Triangles dorés */}
      {Array.from({ length: 12 }).map((_, i) => (
        <polygon key={`t${i}`}
          points="300,108 314,138 286,138"
          fill="#c9a14a"
          opacity="0.6"
          transform={`rotate(${i * 30} 300 300)`}
        />
      ))}

      {/* Chevrons (scarification) */}
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={`c${i}`}
          d="M 282 168 L 300 152 L 318 168"
          fill="none" stroke="#3d2810" strokeWidth="1.6"
          transform={`rotate(${i * 45} 300 300)`}
          opacity="0.7"
        />
      ))}

      <circle cx="300" cy="300" r="148" fill="none" stroke="#7a5618" strokeWidth="1.4" />

      {/* Boss central */}
      <circle cx="300" cy="300" r="64" fill="url(#sh-boss)" stroke="#3d2810" strokeWidth="1.6" />
      <circle cx="300" cy="300" r="36" fill="#a47e29" />
      <circle cx="300" cy="300" r="14" fill="#3d2810" />
    </svg>
  );
}

function Mask() {
  return (
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="hero-art">
      <defs>
        <linearGradient id="mk-face" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#f0d98a" />
          <stop offset="50%" stopColor="#c9a14a" />
          <stop offset="100%" stopColor="#3d2810" />
        </linearGradient>
        <linearGradient id="mk-crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7d8" />
          <stop offset="100%" stopColor="#a47e29" />
        </linearGradient>
      </defs>

      {/* Couronne / crête */}
      <path
        d="M 220 130
           L 240 70 L 260 110
           L 280 60 L 300 100
           L 320 60 L 340 110
           L 360 70 L 380 130
           Z"
        fill="url(#mk-crown)" stroke="#3d2810" strokeWidth="1.2"
      />

      {/* Visage allongé */}
      <ellipse cx="300" cy="330" rx="125" ry="220" fill="url(#mk-face)" stroke="#3d2810" strokeWidth="1.5" />

      {/* Front : bandeau */}
      <ellipse cx="300" cy="180" rx="110" ry="22" fill="#a47e29" stroke="#3d2810" strokeWidth="1" />
      <circle cx="300" cy="180" r="10" fill="#fff7d8" stroke="#3d2810" strokeWidth="1" />

      {/* Yeux : amandes fermées */}
      <path d="M 240 280 Q 268 268 296 280 Q 268 292 240 280 Z" fill="#1a0e02" />
      <path d="M 304 280 Q 332 268 360 280 Q 332 292 304 280 Z" fill="#1a0e02" />
      <line x1="244" y1="280" x2="294" y2="280" stroke="#c9a14a" strokeWidth="0.8" opacity="0.7" />
      <line x1="306" y1="280" x2="356" y2="280" stroke="#c9a14a" strokeWidth="0.8" opacity="0.7" />

      {/* Nez : arête longue */}
      <path d="M 300 290 L 286 410 L 300 425 L 314 410 Z" fill="#a47e29" stroke="#3d2810" strokeWidth="0.8" />
      <line x1="300" y1="295" x2="300" y2="420" stroke="#3d2810" strokeWidth="0.6" opacity="0.5" />

      {/* Bouche : ovale */}
      <ellipse cx="300" cy="468" rx="36" ry="14" fill="#1a0e02" />
      <line x1="266" y1="468" x2="334" y2="468" stroke="#c9a14a" strokeWidth="1" opacity="0.6" />

      {/* Scarifications joues gauche */}
      <g stroke="#3d2810" strokeWidth="1.6" strokeLinecap="round">
        <line x1="218" y1="330" x2="248" y2="345" />
        <line x1="216" y1="350" x2="246" y2="365" />
        <line x1="218" y1="370" x2="248" y2="385" />
        <line x1="222" y1="390" x2="252" y2="400" />
      </g>
      {/* Scarifications joues droite */}
      <g stroke="#3d2810" strokeWidth="1.6" strokeLinecap="round">
        <line x1="382" y1="330" x2="352" y2="345" />
        <line x1="384" y1="350" x2="354" y2="365" />
        <line x1="382" y1="370" x2="352" y2="385" />
        <line x1="378" y1="390" x2="348" y2="400" />
      </g>

      {/* Menton : pendentifs */}
      <g fill="#c9a14a" stroke="#3d2810" strokeWidth="0.8">
        <circle cx="270" cy="540" r="6" />
        <circle cx="300" cy="546" r="7" />
        <circle cx="330" cy="540" r="6" />
      </g>
    </svg>
  );
}

function Drum() {
  return (
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="hero-art">
      <defs>
        <linearGradient id="dr-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3d2810" />
          <stop offset="20%" stopColor="#a47e29" />
          <stop offset="50%" stopColor="#f0d98a" />
          <stop offset="80%" stopColor="#a47e29" />
          <stop offset="100%" stopColor="#1a0e02" />
        </linearGradient>
        <radialGradient id="dr-skin" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#fff7d8" />
          <stop offset="60%" stopColor="#e7d49b" />
          <stop offset="100%" stopColor="#7a5618" />
        </radialGradient>
      </defs>

      {/* Corps du djembé : goblet */}
      <path
        d="M 200 200
           Q 200 230 215 250
           L 240 360
           Q 250 410 240 480
           L 360 480
           Q 350 410 360 360
           L 385 250
           Q 400 230 400 200
           Z"
        fill="url(#dr-wood)" stroke="#3d2810" strokeWidth="1.5"
      />

      {/* Décor sculpté sur le corps */}
      <g stroke="#1a0e02" strokeWidth="1.4" fill="none" opacity="0.7">
        <path d="M 244 290 Q 300 280 356 290" />
        <path d="M 244 310 Q 300 300 356 310" />
        <path d="M 248 360 Q 300 350 352 360" />
      </g>

      {/* Motifs triangulaires (kente) */}
      <g fill="#c9a14a" opacity="0.85">
        <polygon points="270,330 282,346 258,346" />
        <polygon points="300,330 312,346 288,346" />
        <polygon points="330,330 342,346 318,346" />
      </g>

      {/* Peau tendue (haut) */}
      <ellipse cx="300" cy="200" rx="105" ry="26" fill="url(#dr-skin)" stroke="#3d2810" strokeWidth="1.5" />
      <ellipse cx="300" cy="196" rx="98" ry="20" fill="none" stroke="#a47e29" strokeWidth="0.8" />

      {/* Anneau de tension supérieur */}
      <ellipse cx="300" cy="218" rx="105" ry="10" fill="none" stroke="#c9a14a" strokeWidth="2.5" />

      {/* Cordes de tension (zigzag) */}
      <g stroke="#fff7d8" strokeWidth="1.4" fill="none" opacity="0.85">
        {Array.from({ length: 14 }).map((_, i) => {
          const xTop = 200 + (200 / 14) * i;
          const xBot = 240 + (120 / 14) * i;
          return (
            <g key={i}>
              <line x1={xTop} y1="220" x2={xBot} y2="360" />
              <line x1={xBot} y1="360" x2={xTop + 14} y2="220" />
            </g>
          );
        })}
      </g>

      {/* Anneau de tension inférieur */}
      <line x1="240" y1="360" x2="360" y2="360" stroke="#c9a14a" strokeWidth="2.5" />

      {/* Pied / base */}
      <ellipse cx="300" cy="488" rx="68" ry="10" fill="#1a0e02" opacity="0.7" />
    </svg>
  );
}

/* ============================================================
   SLIDES
   ============================================================ */
const slides = [
  {
    kicker: "01 · Précision",
    title: (
      <>
        Une cyberattaque
        <br />
        non anticipée,{" "}
        <span className="gold">c&apos;est l&apos;entreprise</span>
        <br />
        qui en paye le prix.
      </>
    ),
    sub: "Un diagnostic chirurgical pour identifier vos failles, comprendre vos risques et bâtir un plan d'action sur-mesure. La rigueur internationale, la connaissance du terrain.",
    cta: "Voir nos services",
    href: "#services",
    visual: <Spear />,
  },
  {
    kicker: "02 · Protection",
    title: (
      <>
        Découvrez vos failles
        <br />
        avant que <span className="gold">d&apos;autres</span>
        <br />
        ne le fassent.
      </>
    ),
    sub: "Audit, conseil, gouvernance. Nous bâtissons votre première ligne de défense — alignée sur les standards mondiaux, adaptée à vos enjeux locaux.",
    cta: "Découvrir la méthode",
    href: "#services",
    visual: <Shield />,
  },
  {
    kicker: "03 · Identité",
    title: (
      <>
        Faisons de chaque collaborateur
        <br />
        le <span className="gold">premier rempart</span>
        <br />
        de votre entreprise.
      </>
    ),
    sub: "Sensibilisation, ingénierie sociale, gestion de crise. Vos équipes deviennent votre première ligne de défense — préparées, vigilantes, alertes.",
    cta: "Voir le catalogue",
    href: "/formation-de-vos-equipes",
    visual: <Mask />,
  },
  {
    kicker: "04 · Sensibilisation",
    title: (
      <>
        Et si on commençait
        <br />
        par <span className="gold">se parler</span>&nbsp;?
      </>
    ),
    sub: "30 minutes pour comprendre vos enjeux, identifier vos priorités, et vous indiquer les premiers leviers à activer. Sans engagement.",
    cta: "Réserver un échange",
    href: "#contact",
    visual: <Drum />,
  },
];

/* ============================================================
   HERO
   ============================================================ */
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setI((p) => (p + 1) % slides.length);
    }, 7500);
    return () => clearInterval(id);
  }, []);

  const next = () => setI((p) => (p + 1) % slides.length);
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section className="hero-atos">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`hero-slide ${idx === i ? "is-active" : ""}`}
          aria-hidden={idx !== i}
        >
          <div className="hero-slide-text">
            <div className="hero-slide-kicker">{s.kicker}</div>
            <h1 className="hero-slide-title">{s.title}</h1>
            <p className="hero-slide-sub">{s.sub}</p>
            <a href={s.href} className="hero-slide-cta">
              {s.cta}
              <span className="arrow">→</span>
            </a>
          </div>

          <div className="hero-slide-visual">
            <div className="hero-visual-glow" />
            <div className="hero-art-wrap">{s.visual}</div>
          </div>
        </div>
      ))}

      <button className="hero-arrow prev" onClick={prev} aria-label="Slide précédent">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button className="hero-arrow next" onClick={next} aria-label="Slide suivant">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="hero-dots" role="tablist" aria-label="Navigation des slides">
        {slides.map((_, idx) => (
          <button
            key={idx === i ? `on-${i}` : idx}
            className={idx === i ? "on" : ""}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            aria-selected={idx === i}
            role="tab"
          />
        ))}
      </div>

      <div className="hero-counter">
        <span className="now">{String(i + 1).padStart(2, "0")}</span>
        <span className="bar" />
        <span>{String(slides.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
