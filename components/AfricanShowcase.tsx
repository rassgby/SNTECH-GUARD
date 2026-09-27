type Card = {
  src: string;
  kicker: string;
  title: string;
  badge?: string;
};

// Images Unsplash (CDN public, URL stables) — identité africaine moderne et mouvementée
const cards: Card[] = [
  {
    src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80",
    kicker: "Dakar · Skyline",
    title: "Une économie qui se digitalise.",
    badge: "Sénégal",
  },
  {
    src: "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=900&q=80",
    kicker: "Énergie · Mouvement",
    title: "Une jeunesse en mouvement, créative et connectée.",
    badge: "Identité",
  },
  {
    src: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=900&q=80",
    kicker: "Tech · Innovation",
    title: "L'Afrique code, construit, sécurise.",
    badge: "Tech",
  },
  {
    src: "https://images.unsplash.com/photo-1521120098171-bb6cb55b4e7c?auto=format&fit=crop&w=900&q=80",
    kicker: "Marchés · Échanges",
    title: "Des écosystèmes vivants à protéger.",
    badge: "Économie",
  },
  {
    src: "https://images.unsplash.com/photo-1517524008697-bbb1f5e9bb59?auto=format&fit=crop&w=900&q=80",
    kicker: "Culture · Rythme",
    title: "Une culture de la résilience.",
    badge: "Tradition",
  },
  {
    src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    kicker: "Lagos · Mégapole",
    title: "Quand la ville ne s'éteint jamais.",
    badge: "Nigeria",
  },
  {
    src: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=80",
    kicker: "Finance · Mobile",
    title: "Du paiement mobile au cloud souverain.",
    badge: "Fintech",
  },
  {
    src: "https://images.unsplash.com/photo-1564769625392-651b8a3a48f4?auto=format&fit=crop&w=900&q=80",
    kicker: "Talent · Formation",
    title: "Former la prochaine génération de défenseurs.",
    badge: "Talents",
  },
];

export default function AfricanShowcase() {
  // Duplique pour un défilement infini fluide
  const loop = [...cards, ...cards];

  return (
    <section className="africa">
      <div className="africa-header">
        <div>
          <div className="africa-tag">Notre terrain</div>
          <h2 className="africa-title">
            Une cybersécurité <span className="gold">ancrée</span>
            <br />
            dans le pouls de l&apos;Afrique.
          </h2>
        </div>
        <p className="africa-intro">
          Nous protégeons des entreprises qui bâtissent, créent, financent et
          forment au cœur d&apos;un continent en mouvement. Notre force : la
          rigueur internationale couplée à la connaissance fine du terrain.
        </p>
      </div>

      <div className="africa-track-wrap">
        <div className="africa-track">
          {loop.map((c, i) => (
            <article className="africa-card" key={i} aria-label={c.title}>
              {c.badge && <span className="badge">{c.badge}</span>}
              <div
                className="img"
                style={{ backgroundImage: `url(${c.src})` }}
                role="img"
                aria-label={c.title}
              />
              <div className="label">
                <div className="kicker">{c.kicker}</div>
                <h4>{c.title}</h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
