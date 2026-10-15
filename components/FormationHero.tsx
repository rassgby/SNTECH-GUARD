import PageHero from "./PageHero";

export default function FormationHero() {
  return (
    <PageHero
      titleLead="Anticiper les menaces."
      titleAccent="Renforcer la confiance."
      primary={{ label: "Découvrir nos formations", href: "#formations" }}
      secondary={{ label: "Échanger avec un expert", href: "#devis" }}
      art={{ src: "/formation-round-shield.webp", width: 640, height: 640, variant: "round", spin: true }}
      chips={[
        {
          label: "Sensibilisation",
          icon: <path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" />,
        },
        {
          label: "Exercices pratiques",
          icon: (
            <>
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </>
          ),
        },
        {
          label: "Équipes & dirigeants",
          icon: (
            <>
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.6-3.5 3-5.5 6.5-5.5s5.9 2 6.5 5.5M16 5a3.5 3.5 0 010 6.5M18 14.7c2 .7 3.2 2.5 3.5 5.3" />
            </>
          ),
        },
        {
          label: "Cyberdéfense",
          icon: <path d="M12 3l8 3v6c0 4.5-3.3 7.8-8 9-4.7-1.2-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5" />,
        },
      ]}
    />
  );
}
