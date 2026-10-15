import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["600"],
  variable: "--font-cormorant",
  display: "swap",
});

// ⚠️ Remplacez par votre domaine réel dès le déploiement
const siteUrl = "https://www.sntechguard.com";

export const metadata: Metadata = {
  title: {
    default: "SNTECH GUARD — Cybersécurité au Sénégal | Audit, Formation, Conseil",
    template: "%s | SNTECH GUARD",
  },
  description:
    "SNTECH GUARD est la référence en cybersécurité au Sénégal. Audit de sécurité, formations, sensibilisation et conseil à Dakar — protection des entreprises africaines contre les cybermenaces.",
  keywords: [
    "cybersécurité Sénégal",
    "cybersécurité Dakar",
    "sécurité informatique Sénégal",
    "SNTECH GUARD",
    "sntech",
    "sntechguard",
    "techguard",
    "tech guard Sénégal",
    "techguard Dakar",
    "audit sécurité Dakar",
    "formation cybersécurité Afrique",
    "protection cyber entreprise Sénégal",
    "consultant cybersécurité Dakar",
    "pentesting Sénégal",
    "sécurité réseau Sénégal",
    "cybersécurité Afrique de l'Ouest",
    "sécurité au Sénégal",
  ],
  authors: [{ name: "SNTECH GUARD", url: siteUrl }],
  creator: "SNTECH GUARD",
  publisher: "SNTECH GUARD",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_SN",
    url: siteUrl,
    siteName: "SNTECH GUARD",
    title: "SNTECH GUARD — Cybersécurité au Sénégal",
    description:
      "La référence en cybersécurité au Sénégal. Audit, formations et conseil à Dakar — standards internationaux, expertise africaine.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SNTECH GUARD — Cybersécurité au Sénégal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SNTECH GUARD — Cybersécurité au Sénégal",
    description:
      "La référence en cybersécurité au Sénégal. Audit, formations et conseil à Dakar.",
    images: ["/og-image.png"],
    creator: "@sntechguard",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/logo-sntech-crop.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  category: "cybersecurity",
  verification: {
    google: "v1_oZCpFF1h39mQ8Y1Y_tkgD2CzWaOEw-WaHbTzo5Xk",
    other: {
      "msvalidate.01": "A6EFD352D97E567D0337B53274019DEF",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

// Données structurées JSON-LD — LocalBusiness + Organization
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${siteUrl}/#business`,
      name: "SNTECH GUARD",
      alternateName: ["SNTech Guard", "SNTECH", "sntechguard", "TechGuard", "Tech Guard"],
      description:
        "Entreprise de cybersécurité au Sénégal spécialisée en audit de sécurité, formations, sensibilisation et conseil aux entreprises africaines.",
      url: siteUrl,
      logo: `${siteUrl}/logo-sntech.png`,
      image: `${siteUrl}/og-image.png`,
      telephone: "+221771628808",
      email: "contactservice@sntechguardcom.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenue George Pompidou 54",
        addressLocality: "Dakar",
        addressRegion: "Dakar",
        addressCountry: "SN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 14.6937,
        longitude: -17.4441,
      },
      areaServed: [
        { "@type": "Country", name: "Sénégal" },
        { "@type": "Place", name: "Afrique de l'Ouest" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de cybersécurité",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Audit de sécurité informatique",
              description:
                "Diagnostic complet de vos vulnérabilités et plan d'action sur-mesure.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Formation et sensibilisation à la cybersécurité",
              description:
                "Formations pour faire de vos équipes le premier rempart contre les cyberattaques.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Conseil et accompagnement en cybersécurité",
              description:
                "Gouvernance, stratégie et accompagnement continu en sécurité informatique.",
            },
          },
        ],
      },
      foundingDate: "2026",
      legalName: "SNTECH GUARD",
      taxID: "01297284",
      identifier: [
        { "@type": "PropertyValue", name: "NINEA", value: "01297284" },
        { "@type": "PropertyValue", name: "RC", value: "SN DKR 2026 B 13635" },
      ],
      inLanguage: "fr",
      knowsLanguage: ["fr"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "SNTECH GUARD",
      description: "Cybersécurité au Sénégal — Audit, Formation, Conseil",
      publisher: { "@id": `${siteUrl}/#business` },
      inLanguage: "fr",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${cormorant.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <Script
          id="json-ld-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
