export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left" style={{ maxWidth: "100%" }}>
        <div className="hero-meta">
          <span className="pill pill-blue">● Disponible</span>
          <span className="pill">Cybersécurité</span>
          <span className="pill">Dakar · Sénégal</span>
        </div>

        <h1 className="hero-title">
          <span className="word-reveal">
            <span>Protégez</span>
          </span>
          <br />
          <span className="word-reveal">
            <span>votre</span>
          </span>{" "}
          <span className="word-reveal">
            <span className="strike blue">entreprise.</span>
          </span>
          <br />
          <span className="word-reveal">
            <span>Avant</span>
          </span>{" "}
          <span className="word-reveal">
            <span>qu&apos;il ne</span>
          </span>{" "}
          <span className="word-reveal">
            <span>soit trop tard.</span>
          </span>
        </h1>

        <p className="hero-sub">
          Vos données et vos systèmes sont précieux. Nous vous aidons à les
          protéger contre les pirates et les attaques, simplement et
          efficacement.
        </p>

        <div className="hero-cta">
          <a href="#contact" className="btn btn-primary">
            Demander un diagnostic →
          </a>
          <a href="#services" className="btn btn-ghost">
            Voir nos services
          </a>
        </div>

        <div className="hero-footer">
          <div className="stat-item">
            <div className="label">Nos services</div>
            <div className="value">
              <span className="accent">03</span> piliers
            </div>
          </div>
          <div className="stat-item">
            <div className="label">Notre méthode</div>
            <div className="value">Sur-mesure</div>
          </div>
          <div className="stat-item">
            <div className="label">Notre veille</div>
            <div className="value">
              24<span className="accent">/</span>7
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
