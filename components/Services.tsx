const ShieldIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 3L4 8v8c0 7.5 5.14 14.5 12 16.5C22.86 30.5 28 23.5 28 16V8L16 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M11 16.5l3.5 3.5 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="10" r="4" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M4 26c0-4.42 3.58-8 8-8s8 3.58 8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="23" cy="10" r="3" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M26 26c0-3.31-2.69-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);

const CompassIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M21.5 10.5l-4 8-8 4 4-8 8-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <circle cx="16" cy="16" r="1.5" fill="currentColor"/>
  </svg>
);

const CertIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="13" r="7" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M11 22l-3 8 8-3.5 8 3.5-3-8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    <path d="M13 13l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

type Service = {
  num: string;
  name: React.ReactNode;
  desc: string;
  tags: string[];
  outcome: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    num: "01",
    icon: <ShieldIcon />,
    name: (
      <>
        <span className="em">Vérification</span> de votre sécurité
      </>
    ),
    desc: "Nous examinons vos systèmes pour repérer les failles et les risques. À la fin, vous saurez exactement où sont les problèmes — et comment les corriger.",
    tags: ["Diagnostic", "Failles"],
    outcome: "Rapport complet livré en 72h",
  },
  {
    num: "02",
    icon: <UsersIcon />,
    name: (
      <>
        <span className="em">Formation</span> de vos équipes
      </>
    ),
    desc: "Nous apprenons à vos collaborateurs les bons réflexes au quotidien : reconnaître un email piégé, choisir un bon mot de passe, éviter les pièges courants.",
    tags: ["Sensibilisation", "Bons réflexes"],
    outcome: "Résultats visibles dès la 1re session",
  },
  {
    num: "03",
    icon: <CompassIcon />,
    name: (
      <>
        <span className="em">Conseil</span> personnalisé
      </>
    ),
    desc: "Nous vous accompagnons pour mettre en place des règles claires et des outils adaptés à votre entreprise. Pas de copier-coller : une solution qui vous correspond.",
    tags: ["Accompagnement", "Règles"],
    outcome: "Plan d'action sur-mesure",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">

        <div className="services-header">
          <div className="section-tag">Nos services</div>
          <h2 className="services-headline">
            Trois services <span className="blue">disponibles</span>
            <br />
            aujourd&apos;hui. Un quatrième bientôt.
          </h2>
          <p className="services-intro">
            Chaque service répond à un besoin précis. Vous choisissez ce dont
            vous avez besoin — nous nous occupons du reste.
          </p>
        </div>

        <div className="services-cards">
          {services.map((s) => (
            <div className="svc-card" key={s.num}>
              <div className="svc-card-top">
                <div className="svc-icon">{s.icon}</div>
                <span className="svc-num-bg">{s.num}</span>
              </div>

              <h3 className="svc-name">{s.name}</h3>
              <p className="svc-desc">{s.desc}</p>

              <div className="svc-footer">
                <div className="svc-tags">
                  {s.tags.map((t) => (
                    <span className="svc-tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="svc-outcome">{s.outcome}</div>
              </div>

              <div className="svc-arrow">
                <span>→</span>
              </div>
            </div>
          ))}

          {/* Coming soon card */}
          <div className="svc-card svc-card-soon">
            <div className="svc-card-top">
              <div className="svc-icon">
                <CertIcon />
              </div>
              <span className="svc-num-bg">04</span>
            </div>

            <h3 className="svc-name">
              <span className="em">Formations</span> avancées{" "}
              <span className="svc-soon-badge">Bientôt</span>
            </h3>
            <p className="svc-desc">
              Pour les professionnels de l&apos;informatique qui veulent obtenir
              des certifications reconnues en cybersécurité. Programme en
              préparation.
            </p>

            <div className="svc-footer">
              <div className="svc-tags">
                <span className="svc-tag">Certifications</span>
                <span className="svc-tag">Pro IT</span>
              </div>
              <div className="svc-outcome svc-outcome-soon">En cours de préparation</div>
            </div>

            <div className="svc-arrow svc-arrow-soon">
              <span>→</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
