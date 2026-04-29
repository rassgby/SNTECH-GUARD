export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">

        {/* Grande marque */}
        <div className="footer-mark">
          <div className="footer-brand">
            SNTECH <span className="outline">GUARD</span>
          </div>
        </div>

        {/* Colonnes */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Navigation</h4>
            <a href="#mission">Mission</a>
            <a href="#services">Services</a>
            <a href="#approche">Approche</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <a href="#services">Audit de sécurité</a>
            <a href="#services">Sensibilisation</a>
            <a href="#services">Conseil stratégique</a>
            <a href="#services">Formations · bientôt</a>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:contact@sntechguard.com">contact@sntechguard.com</a>
            <a href="tel:+221000000000">+221 00 000 00 00</a>
            <p>Dakar, Sénégal</p>
          </div>

          <div className="footer-col">
            <h4>Suivre</h4>
            <a href="#">LinkedIn ↗</a>
            <a href="#">X / Twitter ↗</a>
            <a href="#">YouTube ↗</a>
          </div>
        </div>

        {/* Bas de page */}
        <div className="footer-bottom">
          <span>© 2026 SNTECH GUARD — Tous droits réservés</span>
          <span>Veille · Audit · Conseil</span>
        </div>

      </div>
    </footer>
  );
}
