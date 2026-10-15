import PageHero from "./PageHero";

export default function AuditHero() {
  return (
    <PageHero
      titleLead="Audits de"
      titleAccent="sécurité."
      primary={{ label: "Découvrir nos audits", href: "#audits" }}
      secondary={{ label: "Échanger avec un expert", href: "#contact" }}
      art={{ src: "/audit-djembe.webp", width: 627, height: 487, variant: "drum", spin: true }}
      chips={[
        {
          label: "Scan de vulnérabilités",
          icon: (
            <>
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </>
          ),
        },
        {
          label: "Comptes & accès",
          icon: (
            <>
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 018 0v4" />
            </>
          ),
        },
        {
          label: "Sauvegardes",
          icon: (
            <>
              <ellipse cx="12" cy="6" rx="8" ry="3" />
              <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
            </>
          ),
        },
        {
          label: "Risque humain",
          icon: (
            <>
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c.8-4 3.8-6 8-6s7.2 2 8 6" />
            </>
          ),
        },
      ]}
    />
  );
}
