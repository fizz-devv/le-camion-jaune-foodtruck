export const SITE_URL = "https://le-camion-jaune-foodtruck.vercel.app";

export const BUSINESS = {
  name: "Le Camion Jaune - Foodtruck",
  shortName: "Le Camion Jaune",
  tagline: "Foodtruck convivial à l'italienne",
  subtitle: "Pizzas artisanales minute · Produits italiens & locaux aubois",
  category: "Food truck pizzas italiennes",
  commune: "Géraudot",
  department: "Aube (10)",
  address: "Plage de Géraudot, 10220 Géraudot",
  streetAddress: "Plage de Géraudot",
  postalCode: "10220",
  city: "Géraudot",
  phone: "06 95 16 64 24",
  phoneHref: "tel:+33695166424",
  email: "contact@lecamionjaune-aube.fr",
  emailHref: "mailto:contact@lecamionjaune-aube.fr",
  instagramHandle: "@lecamionjaune.aube",
  instagramUrl: "https://www.instagram.com/lecamionjaune.aube/",
  existingSiteUrl: "https://lecamionjaune-aube.fr/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Le+Camion+Jaune+Foodtruck+Plage+de+Geraudot+10220+Geraudot",
  mapsLesmontUrl:
    "https://www.google.com/maps/search/?api=1&query=Halle+de+Lesmont+10500+Lesmont",
  rating: {
    value: "5",
    count: 52,
    source: "Google",
  },
  priceRange: "10 € – 16 €",
  legal: {
    company: "SAS MSV TRUCK",
    rcs: "889 175 618 RCS Troyes",
    siret: "889 175 618 00012",
    headquarters: "5 Rue du Pont, 10220 Val-d'Auzon",
    owners: "Émilie et Stéphane Vinson",
  },
} as const;

export const SCHEDULE_REFERENCE = [
  { day: "Lundi", hours: "17h30 – 21h00" },
  { day: "Mardi", hours: "17h30 – 21h00" },
  { day: "Mercredi", hours: "17h30 – 21h00" },
  { day: "Jeudi", hours: "11h30 – 13h30 · 17h30 – 21h00" },
  { day: "Vendredi", hours: "11h30 – 13h30 · 17h30 – 21h00" },
  { day: "Samedi", hours: "Fermé" },
  { day: "Dimanche", hours: "Fermé" },
] as const;

export const TOUR_EVENING_SPOTS = [
  {
    day: "Lundi soir",
    location: "Auzon-les-Marais / Nogent-sur-Aube",
    note: "En alternance",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Auzon-les-Marais+10220",
  },
  {
    day: "Mardi soir",
    location: "Mesnil-Sellières",
    note: "Parking de la mairie",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Mairie+Mesnil-Sellieres+10220",
  },
  {
    day: "Mercredi soir",
    location: "Sainte-Maure",
    note: "Parking de la Boulangerie Artisanale",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sainte-Maure+10150",
  },
  {
    day: "Jeudi soir",
    location: "Feuges / Luyères",
    note: "Parking de l'église (en alternance)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Eglise+Feuges+10150",
  },
  {
    day: "Vendredi soir",
    location: "Lesmont",
    note: "À côté de la halle (17h30 – 21h00)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Halle+de+Lesmont+10500+Lesmont",
  },
] as const;

export const VERIFIED_MENU_HIGHLIGHTS = [
  {
    title: "Pizzas artisanales minute",
    price: "10 € – 16 € à la carte",
    detail:
      "Pâte fine réalisée avec des ingrédients frais, charcuterie tranchée finement du jour et recettes de saison. Exemples cités sur le site officiel : L'Auboise (13,50 €), pizza du moment, Calzone noccio (sucrée). Carte complète [À VÉRIFIER].",
  },
  {
    title: "Desserts maison",
    price: "[À VÉRIFIER]",
    detail:
      "Toujours une touche sucrée pour finir le repas : desserts maison (ex. riz au lait caramel, babas au limoncello de Sorrente, panettone selon la saison).",
  },
  {
    title: "Boissons & bières locales",
    price: "[À VÉRIFIER]",
    detail:
      "Sodas, vins italiens, jus de pomme Les Vergers du Pays d'Othe et bières artisanales JUMIE de Buchères.",
  },
  {
    title: "Coin traiteur & privatisations",
    price: "Sur devis",
    detail:
      "Plateaux apéritif, buffets et privatisations pour événements privés ou professionnels dans l'Aube.",
  },
] as const;

export const VERIFIED_PRODUCTS = {
  italiens: [
    "Mortadelle pistachée",
    "Rostello aux herbes",
    "Schiacciata picante",
    "Mozzarella fior di latte",
    "Gorgonzola DOP & Parmesan DOP",
    "Scamorza fumée & Ricotta",
    "Fontina DOP (nov. à avr.) & Burratina DOP",
    "Sauce Tartufata (champignons & truffes)",
  ],
  locaux: [
    "Poitrine fumée, saucisse Lorraine & polpettes (Kesslick/Lebon)",
    "Andouillette (maison Gilbert Lemelle)",
    "Chaource (fromagerie de Vaudes)",
    "Chèvre mi-frais (Chèvrerie de Creney, mars à nov.)",
    "Œufs plein air (Cocottes & Potagers, Précy-Saint-Martin)",
    "Miel (Les Ruchers de Sainte-Maure)",
    "Jus de pomme (Les Vergers du Pays d'Othe)",
    "Bières artisanales (JUMIE de Buchères)",
  ],
} as const;

export const VERIFIED_REVIEWS = [
  {
    quote:
      "Super pizza ! Pâte légère et des ingrédients savoureux ! La cerise sur la pizza : un accueil vraiment chaleureux !",
    source: "Avis Facebook",
  },
  {
    quote:
      "Les pizzas sont excellentes, originales et faites avec de très bons produits, ça se sent. Super service, peu d'attente au camion.",
    source: "Avis Google",
  },
  {
    quote:
      "Des pizzas aux saveurs inédites ! La localité et la qualité des produits mettent en valeur l'authenticité des pizzas.",
    source: "Avis Google",
  },
] as const;
