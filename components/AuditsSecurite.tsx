export default function AuditsSecurite() {
  const audits = [
    {
      tier: "01",
      level: "Essentiel",
      title: "KANGABA",
      subtitle: "Premier diagnostic",
      duration: "1 à 2 jours",
      audience: "PME · TPE · Cabinets · Commerces",
      // desc: "Un audit ponctuel et accessible pour obtenir une première radiographie de votre sécurité informatique : équipements, mots de passe, mises à jour et Wi-Fi.",
      modules: [
        {
          title: "Audit de sécurité de base",
          points: [
            "Inventaire des équipements (routeurs, PC, Wi-Fi)",
            "Vérification des mots de passe (par défaut, faibles)",
            "Analyse des mises à jour (OS, antivirus)",
            "Vérification des accès (qui a accès à quoi)",
          ],
        },
        {
          title: "Audit Wi-Fi",
          points: [
            "Type de chiffrement (WPA2 / WPA3)",
            "Mot de passe réseau",
            "Réseau invité séparé ou non",
            "Portée du signal (fuite à l'extérieur)",
          ],
        },
      ],
      tarif: "Sur devis · audit ponctuel",
    },
    {
      tier: "02",
      level: "Intermédiaire",
      title: "SANKORE",
      subtitle: "Sécurisation des accès & continuité",
      duration: "2 à 3 jours",
      audience: "PME structurées · ONG · Cabinets en croissance",
      // desc: "Un audit intermédiaire qui couvre la connectivité, la gestion des comptes utilisateurs et la résilience des données. Idéal pour verrouiller vos accès et garantir vos sauvegardes.",
      modules: [
        // {
        //   title: "Audit Wi-Fi",
        //   points: [
        //     "Type de chiffrement (WPA2 / WPA3)",
        //     "Mot de passe réseau",
        //     "Réseau invité séparé ou non",
        //     "Portée du signal (fuite à l'extérieur)",
        //   ],
        // },
        {
          title: "Audit des comptes et accès",
          points: [
            "Comptes inactifs",
            "Droits excessifs (ex : tout le monde admin)",
            "Partage de mots de passe",
            "Accès aux données sensibles",
          ],
        },
        {
          title: "Audit des sauvegardes",
          points: [
            "Existence des backups",
            "Fréquence des sauvegardes",
            "Test de restauration",
            "Protection contre ransomware",
          ],
        },
      ],
      tarif: "Sur devis · audit ponctuel",
    },
    {
      tier: "03",
      level: "Complet",
      title: "LAMAN",
      subtitle: "Audit complet & durcissement",
      duration: "3 à 5 jours",
      audience: "Entreprises · Administrations · Institutions",
      // desc: "L'audit le plus complet : scan technique des vulnérabilités, contrôle approfondi des accès et des sauvegardes, évaluation du facteur humain et durcissement immédiat des configurations critiques.",
      modules: [
        {
          title: "Scan de vulnérabilités",
          points: [
            "Détection de ports ouverts",
            "Services exposés",
            "Failles connues (logiciels obsolètes)",
          ],
        },
        {
          title: "Audit des comptes et accès",
          points: [
            "Comptes inactifs",
            "Droits excessifs (ex : tout le monde admin)",
            "Partage de mots de passe",
            "Accès aux données sensibles",
          ],
        },
        {
          title: "Audit des sauvegardes",
          points: [
            "Existence des backups",
            "Fréquence des sauvegardes",
            "Test de restauration",
            "Protection contre ransomware",
          ],
        },
        {
          title: "Audit « risque humain »",
          points: [
            "Sensibilisation rapide du personnel",
            "Vérification des pratiques (USB, mails, mots de passe)",
            "Mini test simple (optionnel)",
          ],
        },
        {
          title: "Durcissement basique",
          points: [
            "Configuration des pare-feu",
            "Sécurisation Wi-Fi",
            "Mise en place de bonnes pratiques",
          ],
        },
      ],
      tarif: "Sur devis · audit complet",
    },
  ];

  return (
    <section className="ap-section" id="audits">
      <div className="ap-inner">
        <div className="ap-header">
          {/* <div className="section-tag" style={{ justifyContent: "center" }}>
            Catalogue
          </div> */}
          <h2 className="ap-headline">
            Audits de <span className="gold">sécurité</span>.
          </h2>
          <p className="ap-intro">
            Trois niveaux d'audit pour évaluer, sécuriser et renforcer votre
            système d'information selon la maturité de votre organisation.
          </p>
        </div>

        <div className="ap-stack ap-stack-flat">
          {audits.map((a, idx) => (
            <div className="ap-card ap-card-flat" key={idx}>
              <div className="ap-summary ap-summary-flat">
                <div className="ap-summary-left">
                  <span className="ap-tier-chip">
                    Niveau {a.tier} · {a.level}
                  </span>
                  <h3 className="ap-name">{a.title}</h3>
                  <p className="ap-audience">{a.audience}</p>
                </div>
              </div>

              <div className="ap-expand ap-expand-flat">
                <div className="ap-modules">
                  {a.modules.map((m, mIdx) => (
                    <div className="ap-module" key={m.title}>
                      <div className="ap-module-head">
                        <span className="ap-module-num">
                          {String(mIdx + 1).padStart(2, "0")}
                        </span>
                        <h4 className="ap-module-title">{m.title}</h4>
                      </div>
                      <ul className="ap-module-points">
                        {m.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="ap-foot">
                  <span className="ap-tarif">{a.tarif}</span>
                  <a href="#contact" className="ap-btn">
                    Demander le programme
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
