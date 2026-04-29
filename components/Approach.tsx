const pillars = [
  {
    step: "Étape 1",
    num: "01",
    before: "D’abord, on ",
    em: "comprend",
    after: ".",
    text: "Avant tout, on prend le temps de connaître votre entreprise, votre activité et vos besoins. Pas de solution sortie d’une boîte.",
  },
  {
    step: "Étape 2",
    num: "02",
    before: "Ensuite, on ",
    em: "explique",
    after: ".",
    text: "On forme vos équipes avec des mots simples. Parce que la meilleure protection, c’est des collaborateurs qui savent reconnaître les pièges.",
  },
  {
    step: "Étape 3",
    num: "03",
    before: "Et enfin, on ",
    em: "accompagne",
    after: ".",
    text: "On reste à vos côtés dans le temps. Pour ajuster, améliorer, et faire face aux nouvelles menaces qui apparaissent chaque année.",
  },
];

export default function Approach() {
  return (
    <section className="approach" id="approche">
      <div className="approach-header">
        <div className="section-tag approach-reveal">Notre méthode</div>
        <h2 className="approach-headline approach-reveal">
          On ne <span className="outline">répare</span> pas.
          <br />
          On <span className="blue">prépare</span> votre entreprise.
        </h2>
        <p className="approach-sub approach-reveal">
          Trois étapes simples. Chaque entreprise est différente — la méthode
          reste la même, le résultat se construit avec vous.
        </p>
      </div>

      <div className="pillars">
        {pillars.map((p) => (
          <div className="pillar approach-reveal" key={p.num}>
            <div className="pillar-tag">{p.step}</div>
            <div className="pillar-num">{p.num}</div>
            <h3>{p.before}<span className="em">{p.em}</span>{p.after}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
