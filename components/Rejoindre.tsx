export default function Rejoindre() {
  return (
    <section className="rejoindre-section" id="rejoindre">
      <div className="rejoindre-inner">

        <div className="section-tag" style={{ marginBottom: "24px" }}>Carrières</div>

        <div className="rejoindre-card">

          {/* Ornement de fond */}
          <div className="rejoindre-bg-orb" aria-hidden="true" />

          {/* Colonne gauche */}
          <div className="rejoindre-left">
            {/* <div className="rejoindre-badge">
              <span className="rejoindre-dot" />
              Recrutement ouvert
            </div> */}

            <h2 className="rejoindre-title">
              Vous voulez bâtir<br />
              la cybersécurité<br />
              <span className="gold">de demain ?</span>
            </h2>

            <p className="rejoindre-desc">
              SNTECH GUARD grandit et cherche des personnes passionnées, rigoureuses et engagées.
              Que vous soyez expert ou en reconversion, si la sécurité numérique vous anime — votre place est ici.
            </p>

            <a
              href="mailto:contactservice@sntechguardcom.com?subject=Candidature%20spontanée%20–%20SNTECH%20GUARD"
              className="rejoindre-cta"
            >
              Envoyer ma candidature
              <span className="arrow">→</span>
            </a>
          </div>

          {/* Colonne droite — atouts */}
          <div className="rejoindre-right">
            {[
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                ),
                title: "Mission qui a du sens",
                desc: "Protéger les entreprises africaines contre les cybermenaces.",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v4l3 3"/>
                  </svg>
                ),
                title: "Environnement de croissance",
                desc: "Montez en compétences aux côtés d'une équipe technique exigeante.",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                ),
                title: "Équipe soudée",
                desc: "Une culture d'entraide, de rigueur et de fierté collective.",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                ),
                title: "Projets concrets",
                desc: "Audits réels, formations terrain, impact mesurable dès le premier jour.",
              },
            ].map((item) => (
              <div className="rejoindre-perk" key={item.title}>
                <div className="rejoindre-perk-icon">{item.icon}</div>
                <div>
                  <div className="rejoindre-perk-title">{item.title}</div>
                  <div className="rejoindre-perk-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .rejoindre-section {
          background: var(--bg);
          padding: clamp(72px, 9vw, 128px) var(--gutter);
        }
        .rejoindre-inner {
          max-width: var(--max);
          margin: 0 auto;
        }

        /* Card principale — Thème Clair */
        .rejoindre-card {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          background: linear-gradient(135deg, #ffffff 0%, var(--bg-alt) 100%);
          border: 1px solid var(--line);
          border-radius: 24px;
          padding: clamp(40px, 5vw, 72px);
          overflow: hidden;
          box-shadow:
            0 20px 60px rgba(201,161,74,.08),
            0 4px 20px rgba(14,14,16,.03);
        }

        /* Orbe décoratif clair */
        .rejoindre-bg-orb {
          position: absolute;
          top: -120px; right: -120px;
          width: 480px; height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201,161,74,.15) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Colonne gauche */
        .rejoindre-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
        }
        .rejoindre-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: var(--gold-strong);
          border: 1px solid rgba(201,161,74,.3);
          border-radius: 100px;
          padding: 5px 14px;
          width: fit-content;
        }
        .rejoindre-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--gold-strong);
          box-shadow: 0 0 0 3px rgba(201,161,74,.25);
          animation: pulse-dot 2s infinite;
        }
        .rejoindre-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 700;
          color: var(--ink);
          line-height: 1.15;
          margin: 0;
        }
        .rejoindre-title .gold {
          color: var(--gold-strong);
        }
        .rejoindre-desc {
          font-size: 1rem;
          color: var(--ink-soft);
          line-height: 1.7;
          margin: 0;
          max-width: 420px;
        }
        .rejoindre-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--gold);
          color: #ffffff;
          font-weight: 600;
          font-size: .92rem;
          letter-spacing: .04em;
          padding: 14px 28px;
          border-radius: 100px;
          text-decoration: none;
          width: fit-content;
          transition: background .2s, transform .15s, box-shadow .2s;
          box-shadow: 0 4px 20px rgba(201,161,74,.25);
          margin-top: 8px;
        }
        .rejoindre-cta:hover {
          background: var(--gold-strong);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(201,161,74,.4);
        }
        .rejoindre-cta .arrow { transition: transform .2s; }
        .rejoindre-cta:hover .arrow { transform: translateX(4px); }

        /* Colonne droite */
        .rejoindre-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
          justify-content: center;
          position: relative;
        }
        .rejoindre-perk {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid var(--line-soft);
          box-shadow: 0 4px 16px rgba(14,14,16,.02);
          transition: all .25s var(--ease);
        }
        .rejoindre-perk:hover {
          background: var(--gold-tint);
          border-color: var(--gold-soft);
          transform: translateX(4px);
          box-shadow: 0 8px 24px rgba(201,161,74,.12);
        }
        .rejoindre-perk-icon {
          width: 42px; height: 42px;
          border-radius: 12px;
          background: var(--gold-tint);
          border: 1px solid rgba(201,161,74,.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold-strong);
          flex-shrink: 0;
        }
        .rejoindre-perk-title {
          font-size: .95rem;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 4px;
        }
        .rejoindre-perk-desc {
          font-size: .85rem;
          color: var(--muted);
          line-height: 1.5;
        }

        /* Responsive */
        @media (max-width: 860px) {
          .rejoindre-card {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .rejoindre-bg-orb { display: none; }
        }
        @media (max-width: 480px) {
          .rejoindre-card { padding: 32px 24px; }
          .rejoindre-title { font-size: clamp(1.7rem, 8vw, 2.2rem); }
        }
      `}</style>
    </section>
  );
}
