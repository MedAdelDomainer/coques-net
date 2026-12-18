export type Brand = {
  slug: string;
  name: string;
  color: string;
  intro: string;
};

export type Model = {
  slug: string; // utilisé dans l'URL : /coque-{slug}/
  name: string;
  brand: string;
  year: number;
  badge?: 'Nouveau' | 'Populaire' | 'Pliable';
  foldable?: boolean;
  magsafe?: boolean;
  note?: string;
};

export type CaseType = {
  slug: string;
  name: string; // ex. "Coque antichoc"
  keyword: string; // mot-clé ajouté à la recherche Amazon
  icon: string;
  short: string;
  pros: string[];
  cons: string[];
  forWho: string;
};

export const brands: Brand[] = [
  {
    slug: 'apple',
    name: 'Apple',
    color: '#111827',
    intro:
      "Les iPhone changent légèrement de dimensions et de bloc photo à chaque génération : une coque d'iPhone 17 Pro ne va pas forcément sur un iPhone 18 Pro. Choisissez toujours la coque de votre modèle exact.",
  },
  {
    slug: 'samsung',
    name: 'Samsung',
    color: '#1428a0',
    intro:
      "Des Galaxy A abordables aux pliables Galaxy Z, la gamme Samsung est très large. Les modèles d'une même série (S26, S26+, S26 Ultra) ont des tailles différentes : vérifiez bien la référence avant d'acheter.",
  },
  {
    slug: 'xiaomi',
    name: 'Xiaomi',
    color: '#ff6900',
    intro:
      "Redmi Note, POCO et Xiaomi T : les noms se ressemblent beaucoup. Un Redmi Note 15 et un Redmi Note 15 Pro n'ont pas le même format, la coque doit correspondre exactement à votre modèle.",
  },
  {
    slug: 'google',
    name: 'Google Pixel',
    color: '#1a73e8',
    intro:
      "Les Pixel se reconnaissent à leur barre photo horizontale, qui demande une découpe précise. Les modèles « a » sont plus abordables mais n'ont pas les mêmes dimensions que les modèles standards.",
  },
  {
    slug: 'honor',
    name: 'Honor',
    color: '#00a3e0',
    intro:
      "Honor propose des modèles Lite très populaires et des haut de gamme Magic. Le module photo circulaire et volumineux des Magic mérite une coque avec un rebord surélevé.",
  },
];

export const models: Model[] = [
  // Apple
  { slug: 'iphone-18-pro-max', name: 'iPhone 18 Pro Max', brand: 'apple', year: 2026, badge: 'Nouveau', magsafe: true },
  { slug: 'iphone-18-pro', name: 'iPhone 18 Pro', brand: 'apple', year: 2026, badge: 'Nouveau', magsafe: true },
  { slug: 'iphone-duo', name: 'iPhone Duo', brand: 'apple', year: 2026, badge: 'Pliable', foldable: true, note: "Premier iPhone pliable : les coques doivent laisser la charnière libre tout en protégeant les deux moitiés." },
  { slug: 'iphone-air', name: 'iPhone Air', brand: 'apple', year: 2025, magsafe: true, note: "Très fin et léger : une coque fine préserve son principal atout, mais une coque trop souple protège peu en cas de torsion." },
  { slug: 'iphone-17', name: 'iPhone 17', brand: 'apple', year: 2025, badge: 'Populaire', magsafe: true },
  { slug: 'iphone-17e', name: 'iPhone 17e', brand: 'apple', year: 2026 },
  { slug: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', brand: 'apple', year: 2025, badge: 'Populaire', magsafe: true },
  { slug: 'iphone-17-pro', name: 'iPhone 17 Pro', brand: 'apple', year: 2025, badge: 'Populaire', magsafe: true },
  { slug: 'iphone-16', name: 'iPhone 16', brand: 'apple', year: 2024, magsafe: true },
  { slug: 'iphone-16-pro', name: 'iPhone 16 Pro', brand: 'apple', year: 2024, magsafe: true },
  { slug: 'iphone-15', name: 'iPhone 15', brand: 'apple', year: 2023, magsafe: true },
  // Samsung
  { slug: 'galaxy-s26-ultra', name: 'Galaxy S26 Ultra', brand: 'samsung', year: 2026, badge: 'Populaire', note: "Avec son stylet S Pen intégré, vérifiez que la coque laisse l'accès au logement du stylet." },
  { slug: 'galaxy-s26-plus', name: 'Galaxy S26+', brand: 'samsung', year: 2026 },
  { slug: 'galaxy-s26', name: 'Galaxy S26', brand: 'samsung', year: 2026, badge: 'Populaire' },
  { slug: 'galaxy-s26-fe', name: 'Galaxy S26 FE', brand: 'samsung', year: 2026 },
  { slug: 'galaxy-z-fold8-ultra', name: 'Galaxy Z Fold8 Ultra', brand: 'samsung', year: 2026, badge: 'Pliable', foldable: true },
  { slug: 'galaxy-z-fold8', name: 'Galaxy Z Fold8', brand: 'samsung', year: 2026, badge: 'Pliable', foldable: true },
  { slug: 'galaxy-z-flip8', name: 'Galaxy Z Flip8', brand: 'samsung', year: 2026, badge: 'Pliable', foldable: true, note: "Format clapet : la coque est généralement en deux parties, une pour chaque moitié." },
  { slug: 'galaxy-s25', name: 'Galaxy S25', brand: 'samsung', year: 2025, badge: 'Populaire' },
  { slug: 'galaxy-s25-ultra', name: 'Galaxy S25 Ultra', brand: 'samsung', year: 2025 },
  { slug: 'galaxy-a56', name: 'Galaxy A56', brand: 'samsung', year: 2025 },
  { slug: 'galaxy-a36', name: 'Galaxy A36', brand: 'samsung', year: 2025 },
  { slug: 'galaxy-a17', name: 'Galaxy A17', brand: 'samsung', year: 2025, badge: 'Populaire' },
  // Xiaomi
  { slug: 'xiaomi-17-ultra', name: 'Xiaomi 17 Ultra', brand: 'xiaomi', year: 2026, badge: 'Nouveau' },
  { slug: 'xiaomi-17t-pro', name: 'Xiaomi 17T Pro', brand: 'xiaomi', year: 2026 },
  { slug: 'poco-f8-pro', name: 'POCO F8 Pro', brand: 'xiaomi', year: 2026 },
  { slug: 'redmi-note-15-pro-plus', name: 'Redmi Note 15 Pro+', brand: 'xiaomi', year: 2026 },
  { slug: 'redmi-note-15-pro', name: 'Redmi Note 15 Pro', brand: 'xiaomi', year: 2026, badge: 'Populaire' },
  { slug: 'redmi-note-15', name: 'Redmi Note 15', brand: 'xiaomi', year: 2026, badge: 'Populaire' },
  { slug: 'redmi-15c', name: 'Redmi 15C', brand: 'xiaomi', year: 2025 },
  // Google
  { slug: 'pixel-11-pro', name: 'Pixel 11 Pro', brand: 'google', year: 2026, badge: 'Nouveau' },
  { slug: 'pixel-11', name: 'Pixel 11', brand: 'google', year: 2026 },
  { slug: 'pixel-10', name: 'Pixel 10', brand: 'google', year: 2025 },
  { slug: 'pixel-10a', name: 'Pixel 10a', brand: 'google', year: 2026, badge: 'Populaire' },
  { slug: 'pixel-9a', name: 'Pixel 9a', brand: 'google', year: 2025 },
  // Honor
  { slug: 'honor-magic8-pro', name: 'Honor Magic8 Pro', brand: 'honor', year: 2026 },
  { slug: 'honor-magic8-lite', name: 'Honor Magic8 Lite', brand: 'honor', year: 2026 },
  { slug: 'honor-400-pro', name: 'Honor 400 Pro', brand: 'honor', year: 2025 },
  { slug: 'honor-400-lite', name: 'Honor 400 Lite', brand: 'honor', year: 2025, badge: 'Populaire' },
];

export const caseTypes: CaseType[] = [
  {
    slug: 'antichoc',
    name: 'Coque antichoc',
    keyword: 'antichoc',
    icon: '🛡️',
    short: 'Coins renforcés et rebords surélevés pour encaisser les chutes.',
    pros: ['Meilleure protection contre les chutes', 'Rebords qui protègent écran et objectifs', 'Bonne prise en main'],
    cons: ['Plus épaisse et plus lourde', 'Moins discrète'],
    forWho: 'Les maladroits, les enfants, les métiers manuels et tous ceux qui ne veulent pas payer une réparation.',
  },
  {
    slug: 'transparente',
    name: 'Coque transparente',
    keyword: 'transparente',
    icon: '💎',
    short: "Montre la couleur d'origine du téléphone tout en le protégeant.",
    pros: ['Laisse voir le design du téléphone', 'Fine et légère', 'Prix accessible'],
    cons: ['Le TPU bas de gamme jaunit avec le temps', 'Protection moyenne en cas de forte chute'],
    forWho: "Ceux qui ont choisi leur téléphone pour sa couleur et veulent la garder visible.",
  },
  {
    slug: 'silicone',
    name: 'Coque silicone',
    keyword: 'silicone',
    icon: '🎨',
    short: 'Toucher doux, bonne adhérence et grand choix de couleurs.',
    pros: ['Très agréable en main', 'Ne glisse pas', 'Nombreuses couleurs'],
    cons: ['Attire la poussière et les peluches', 'Difficile à glisser dans une poche serrée'],
    forWho: 'Ceux qui veulent une bonne prise en main et une touche de couleur.',
  },
  {
    slug: 'portefeuille',
    name: 'Étui portefeuille',
    keyword: 'etui portefeuille',
    icon: '👛',
    short: "Rabat qui protège l'écran et range cartes et billets.",
    pros: ['Protège aussi l’écran', 'Range cartes et billets', 'Souvent un support vidéo'],
    cons: ['Encombrant', 'Rabat à ouvrir à chaque utilisation'],
    forWho: 'Ceux qui veulent sortir avec seulement leur téléphone.',
  },
  {
    slug: 'magnetique',
    name: 'Coque magnétique (MagSafe / Qi2)',
    keyword: 'magnetique magsafe',
    icon: '🧲',
    short: 'Aimants intégrés pour chargeurs, supports voiture et accessoires.',
    pros: ['Compatible chargeurs et supports magnétiques', 'Alignement parfait pour la recharge sans fil', 'Accessoires clipsables (porte-cartes, batterie)'],
    cons: ['Plus chère', 'Intérêt limité sans accessoires magnétiques'],
    forWho: 'Les utilisateurs de chargeurs sans fil, de supports voiture ou de porte-cartes magnétiques.',
  },
  {
    slug: 'fine',
    name: 'Coque fine',
    keyword: 'fine ultra slim',
    icon: '🪶',
    short: "Protection minimale, presque invisible, contre les rayures.",
    pros: ['Ne change pas la taille du téléphone', 'Très légère', 'Discrète'],
    cons: ['Protège peu contre les chutes', 'Bords souvent peu surélevés'],
    forWho: 'Les soigneux qui veulent surtout éviter les rayures du quotidien.',
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug)!;
export const modelsByBrand = (slug: string) => models.filter((m) => m.brand === slug);
