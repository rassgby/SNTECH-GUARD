export default function Navigation() {
  return (
    <nav>
      <div className="logo">
        <span className="logo-bracket">[</span>SNTECH GUARD
        <span className="logo-bracket">]</span>
      </div>
      <div className="nav-links">
        <a href="#mission">Qui sommes-nous</a>
        <a href="#services">Services</a>
        <a href="#approche">Méthode</a>
        <a href="#contact" className="nav-cta">
          → Nous contacter
        </a>
      </div>
    </nav>
  );
}
