export const SITE = {
  name: 'Coques.net',
  url: 'https://coques.net',
  description:
    'Guides et sélections de coques pour iPhone, Samsung, Xiaomi, Google Pixel et Honor : antichoc, transparentes, MagSafe, portefeuille. Conseils indépendants pour bien protéger votre téléphone.',
  email: 'contact@coques.net',
  editor: 'Med Adel',
  amazonTag: 'coquesnet-21',
  lastUpdate: 'décembre 2026',
};

/** Lien de recherche Amazon.fr avec le tag partenaire (pas de prix ni d'image copiés). */
export function amazonSearch(query: string): string {
  const k = encodeURIComponent(query).replace(/%20/g, '+');
  return `https://www.amazon.fr/s?k=${k}&tag=${SITE.amazonTag}`;
}

export const DISCLOSURE =
  'En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.';
