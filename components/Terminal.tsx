export default function Terminal() {
  return (
    <div className="terminal">
      <div className="terminal-header">
        <div className="terminal-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="terminal-title">sntech_guard — bash — 80×24</div>
        <div style={{ width: 50 }}></div>
      </div>
      <div className="terminal-body">
        <div className="term-line">
          <span className="term-prompt">→</span>{" "}
          <span className="term-key">Démarrage du diagnostic de sécurité…</span>
        </div>
        <div className="term-line">
          <span className="term-comment"># Analyse de votre système en cours</span>
        </div>
        <div className="term-line">→ Connexion sécurisée établie</div>
        <div className="term-line">
          <span className="term-prompt">→</span>{" "}
          <span className="term-key">Recherche de failles</span> en cours…
        </div>
        <div className="term-line">→ Vérification de tous vos accès</div>
        <div className="term-progress">
          <span style={{ opacity: 0.6 }}>[████████████████]</span>
          <span style={{ color: "var(--green)" }}>100%</span>
        </div>
        <div className="term-line">
          <span className="term-success">✓</span> Analyse terminée —{" "}
          <span className="term-success">14 éléments vérifiés</span>
        </div>
        <div className="term-line">
          <span className="term-warning">!</span>{" "}
          <span className="term-warning">3 failles importantes trouvées</span>
        </div>
        <div className="term-line">
          <span className="term-warning">!</span>{" "}
          <span className="term-warning">7 améliorations à prévoir</span>
        </div>
        <div className="term-table">
          <div className="term-table-row">
            <span>· Surveillance des données</span>
            <span className="ok">OK</span>
          </div>
          <div className="term-table-row">
            <span>· Formation des employés</span>
            <span className="warn">À renforcer</span>
          </div>
          <div className="term-table-row">
            <span>· Plan en cas d&apos;attaque</span>
            <span className="warn">À mettre en place</span>
          </div>
        </div>
        <div className="term-line">
          <span className="term-prompt">→</span>{" "}
          <span className="term-key">Recommandations prêtes</span>
        </div>
        <div className="term-line">
          <span className="term-success">→ Voulez-vous en discuter ?</span>
          <span className="term-cursor"></span>
        </div>
      </div>
    </div>
  );
}
