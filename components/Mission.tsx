export default function Mission() {
  return (
    <section className="mission" id="mission">
      <div className="mission-grid">
        <div className="mission-body">
          <div className="section-tag">Qui sommes-nous</div>
          <h2 className="mission-headline">
            La sécurité, ce n&apos;est pas{" "}
            <span className="blue">un produit qu&apos;on achète</span>.
            <br />
            C&apos;est <span className="highlight">une habitude</span> qui se
            construit.
          </h2>
          <p className="lead">
            Toutes les entreprises sont aujourd'hui exposées aux cyberattaques. Notre mission ? Vous protéger, sans jargon ni solutions miracles.
          </p>
          {/* <p>
            Nous vous aidons à <strong>identifier les risques</strong>, <strong>former vos équipes</strong> et prendre les bonnes décisions informatiques dans la durée, avec méthode et bon sens.
          </p> */}
        </div>

        <aside className="mission-side">
          <div>
            <h3>Création</h3>
            <p>Sénégal, 2025</p>
          </div>
          <div>
            <h3>Notre métier</h3>
            <p>Protéger vos données contre les attaques.</p>
          </div>
          <div>
            <h3>Où nous trouver</h3>
            <p>À Dakar, sur place ou à distance.</p>
          </div>
          <div>
            <h3>Notre engagement</h3>
            <p>Un accompagnement sur le long terme.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
//   );
// }
