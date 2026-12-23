import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — Pizzas italiennes à ${BUSINESS.commune}`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description:
    "Food truck pizzas italiennes à Géraudot et en périphérie de Troyes (Aube). Produits frais d'Italie et producteurs locaux. Note Google 5/5 (52 avis). Commandez au 06 95 16 64 24.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Pizzas italiennes à ${BUSINESS.commune}`,
    description:
      "Pizzas artisanales minute (10 € – 16 €), produits italiens et locaux aubois. Plage de Géraudot & tournée en Aube.",
    images: [{ url: "/images/hero-truck.jpg", width: 1280, height: 720 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: BUSINESS.name,
    description:
      "Food truck de pizzas italiennes artisanales préparées avec des produits frais d'Italie et de producteurs locaux aubois.",
    url: SITE_URL,
    telephone: "+33695166424",
    email: BUSINESS.email,
    priceRange: "10€-16€",
    servesCuisine: ["Italian", "Pizza"],
    image: `${SITE_URL}/images/hero-truck.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.city,
      postalCode: BUSINESS.postalCode,
      addressCountry: "FR",
    },
    hasMap: BUSINESS.mapsUrl,
    sameAs: [BUSINESS.instagramUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating.value,
      reviewCount: BUSINESS.rating.count,
      bestRating: "5",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
        opens: "17:30",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Thursday", "Friday"],
        opens: "11:30",
        closes: "13:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Thursday", "Friday"],
        opens: "17:30",
        closes: "21:00",
      },
    ],
  };

  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
