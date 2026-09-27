export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">

        {/* Brand + colonnes */}
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">
            <span className="footer-brand-name">SNTECH GUARD</span>
            <p className="footer-brand-tagline">Cybersécurité · Dakar, Sénégal</p>
            <div className="footer-socials">
              <a href="#">LinkedIn ↗</a>
              <a href="#">X ↗</a>
              <a href="#">YouTube ↗</a>
            </div>
          </div>

          {/* Colonnes liens */}
          <div className="footer-links">
            <div className="footer-col">
              <h4>Navigation</h4>
              <a href="/#services">Services</a>
              <a href="/formation-de-vos-equipes">Formations</a>
              <a href="/#approche">Approche</a>
              <a href="/#contact">Contact</a>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <a href="/audit-securite-informatique">Audit de sécurité</a>
              <a href="/formation-de-vos-equipes">Sensibilisation</a>
              <a href="/#contact">Accompagnement</a>
              <a href="/formation-de-vos-equipes">Formations · bientôt</a>
            </div>

            <div className="footer-col">
              <h4>Nous joindre</h4>
              <a href="mailto:contactservice@sntechguardcom.com">contactservice@sntechguardcom.com</a>
              <a href="tel:+221000000000">+221 77 162 88 08</a>
              <p>Ave george pompidou 54</p>
            </div>
          </div>
        </div>

        {/* Légal + Copyright */}
        <div className="footer-bottom-wrap">
          <div className="footer-legal">
            <span>NINEA : 01297284</span>
            <span className="footer-legal-sep">·</span>
            <span>RC : SN DKR 2026 B 13635</span>
          </div>
          <div className="footer-bottom">
            <span>© 2026 SNTECH GUARD — Tous droits réservés</span>
            <span className="footer-bottom-tags">Audit · Formation · Accompagnement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
