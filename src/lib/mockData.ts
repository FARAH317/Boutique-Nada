import type { Product } from './types';

// Vraies photos de caftans Nada Boutique
import caftanIvoirePerles from '../assets/products/caftan-ivoire-perles.jpg';
import caftanNoirOrange from '../assets/products/caftan-noir-orange.jpg';
import caftanOrangeCorail from '../assets/products/caftan-orange-corail.jpg';
import caftanIvoireEmeraude from '../assets/products/caftan-ivoire-emeraude.jpg';
import caftanTerracottaOr from '../assets/products/caftan-terracotta-or.jpg';
import caftanGrisPerleOr from '../assets/products/caftan-gris-perle-or.jpg';
import caftanNoirOrangeFloral from '../assets/products/caftan-noir-orange-floral.jpg';
import caftanRosePoudreBordeaux from '../assets/products/caftan-rose-poudre-bordeaux.jpg';
import caftanBleuRoiJaune from '../assets/products/caftan-bleu-roi-jaune.jpg';
import caftanIvoireVertEau from '../assets/products/caftan-ivoire-vert-eau.jpg';
import caftanEmeraude from '../assets/products/caftan-emeraude.jpg';
import caftanTerracottaIvoire from '../assets/products/caftan-terracotta-ivoire.jpg';
import caftanGrisBleuRoi from '../assets/products/caftan-gris-bleu-roi.jpg';
import caftanBeigePrune from '../assets/products/caftan-beige-prune.jpg';
import caftanIvoireTaupeOr from '../assets/products/caftan-ivoire-taupe-or.jpg';
import caftanVertBordeaux from '../assets/products/caftan-vert-bordeaux.jpg';

const sizesStd = ['S', 'M', 'L', 'XL', 'XXL'];

const sizeGuide = [
  { size: 'S', poitrine: '86-90 cm', taille: '68-72 cm', longueur: '148 cm' },
  { size: 'M', poitrine: '91-95 cm', taille: '73-77 cm', longueur: '150 cm' },
  { size: 'L', poitrine: '96-101 cm', taille: '78-83 cm', longueur: '152 cm' },
  { size: 'XL', poitrine: '102-108 cm', taille: '84-90 cm', longueur: '154 cm' },
  { size: 'XXL', poitrine: '109-116 cm', taille: '91-98 cm', longueur: '156 cm' },
];

interface CaftanSeed {
  name: string;
  image: string;
  colors: { name: string; hex: string }[];
  basePrice: number;
}

const seeds: CaftanSeed[] = [
  {
    name: 'Caftan Ivoire Impérial',
    image: caftanIvoirePerles,
    colors: [{ name: 'Ivoire', hex: '#F3E9D8' }, { name: 'Or', hex: '#C6A15B' }],
    basePrice: 22000,
  },
  {
    name: 'Caftan Nuit Safran',
    image: caftanNoirOrange,
    colors: [{ name: 'Noir', hex: '#171310' }, { name: 'Orange corail', hex: '#E36B2C' }],
    basePrice: 24500,
  },
  {
    name: 'Caftan Flamme Royale',
    image: caftanOrangeCorail,
    colors: [{ name: 'Orange corail', hex: '#E85D2C' }, { name: 'Rouge cuivré', hex: '#B5432B' }],
    basePrice: 26000,
  },
  {
    name: 'Caftan Jardin d\'Émeraude',
    image: caftanIvoireEmeraude,
    colors: [{ name: 'Ivoire', hex: '#F3E9D8' }, { name: 'Émeraude', hex: '#0E4034' }],
    basePrice: 25500,
  },
  {
    name: 'Caftan Ambre Doré',
    image: caftanTerracottaOr,
    colors: [{ name: 'Terracotta', hex: '#B65B34' }, { name: 'Or', hex: '#C6A15B' }],
    basePrice: 27500,
  },
  {
    name: 'Caftan Perle Argentée',
    image: caftanGrisPerleOr,
    colors: [{ name: 'Gris perle', hex: '#D9D4CC' }, { name: 'Or', hex: '#C6A15B' }],
    basePrice: 28500,
  },
  {
    name: 'Caftan Rubis des Sables',
    image: caftanNoirOrangeFloral,
    colors: [{ name: 'Noir', hex: '#171310' }, { name: 'Or vieilli', hex: '#B98A3E' }],
    basePrice: 23500,
  },
  {
    name: 'Caftan Rosée Bordeaux',
    image: caftanRosePoudreBordeaux,
    colors: [{ name: 'Rose poudré', hex: '#E3C3B8' }, { name: 'Bordeaux', hex: '#5E1A24' }],
    basePrice: 21500,
  },
  {
    name: 'Caftan Saphir Doré',
    image: caftanBleuRoiJaune,
    colors: [{ name: 'Bleu roi', hex: '#1E2E8E' }, { name: 'Jaune', hex: '#E8C93B' }],
    basePrice: 24000,
  },
  {
    name: 'Caftan Lagune Céleste',
    image: caftanIvoireVertEau,
    colors: [{ name: 'Ivoire', hex: '#F3E9D8' }, { name: 'Vert d\'eau', hex: '#8FBFB0' }],
    basePrice: 29500,
  },
  {
    name: 'Caftan Émeraude Sultane',
    image: caftanEmeraude,
    colors: [{ name: 'Émeraude', hex: '#0E4034' }, { name: 'Or', hex: '#C6A15B' }],
    basePrice: 23000,
  },
  {
    name: 'Caftan Terracotta Ivoire',
    image: caftanTerracottaIvoire,
    colors: [{ name: 'Terracotta', hex: '#A8492E' }, { name: 'Ivoire', hex: '#F3E9D8' }],
    basePrice: 26500,
  },
  {
    name: 'Caftan Ciel Impérial',
    image: caftanGrisBleuRoi,
    colors: [{ name: 'Gris perle', hex: '#D9D4CC' }, { name: 'Bleu roi', hex: '#1E2E8E' }],
    basePrice: 25000,
  },
  {
    name: 'Caftan Prune Élégance',
    image: caftanBeigePrune,
    colors: [{ name: 'Beige', hex: '#D8C6AC' }, { name: 'Prune', hex: '#3E1F3D' }],
    basePrice: 22500,
  },
  {
    name: 'Caftan Ivoire Taupe',
    image: caftanIvoireTaupeOr,
    colors: [{ name: 'Ivoire', hex: '#F3E9D8' }, { name: 'Taupe', hex: '#8A7A66' }],
    basePrice: 27000,
  },
  {
    name: 'Caftan Émeraude Grenat',
    image: caftanVertBordeaux,
    colors: [{ name: 'Émeraude', hex: '#0E4034' }, { name: 'Grenat', hex: '#7A1F2B' }],
    basePrice: 24500,
  },
];

const descriptions = [
  "Une pièce d'exception façonnée dans la plus pure tradition du caftan marocain, où la broderie main et les perles se répondent en un jeu de lumière raffiné. Une silhouette qui honore chaque occasion de prestige.",
  "Confectionné avec un tissu satiné noble, ce caftan marie la richesse des broderies orientales à une coupe fluide et élégante, pour une allure à la fois royale et intemporelle.",
  "Un hommage à l'artisanat marocain : ceinture brodée, perles cousues main et manches évasées composent une pièce d'exception, pensée pour les grandes cérémonies.",
];

function buildProducts(): Product[] {
  return seeds.map((seed, i) => {
    const counter = i + 1;
    const id = `caftan-${counter}`;
    const isPromo = counter % 3 === 0;
    const isNew = counter % 4 === 0 || counter > seeds.length - 4;
    const oldPrice = isPromo ? seed.basePrice : undefined;
    const price = isPromo ? Math.round((seed.basePrice * 0.82) / 100) * 100 : seed.basePrice;

    return {
      id,
      name: seed.name,
      slug: seed.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      price,
      oldPrice,
      images: [seed.image, seed.image],
      colors: seed.colors,
      sizes: sizesStd,
      description: descriptions[counter % descriptions.length],
      composition: [
        'Tissu : crêpe premium, doublure satinée',
        'Broderies et perles cousues à la main',
        'Ceinture assortie incluse',
        'Entretien : nettoyage à sec exclusivement',
      ],
      sizeGuide,
      rating: 4.3 + ((counter % 7) / 10),
      reviewsCount: 6 + (counter % 35),
      reviews: [
        {
          id: `${id}-rev-1`,
          author: 'Nawel R.',
          rating: 5,
          comment: 'Un caftan somptueux, les finitions sont exceptionnelles. Je l\'ai porté à un mariage, tout le monde m\'a complimentée.',
          date: '2026-05-18',
        },
        {
          id: `${id}-rev-2`,
          author: 'Fatima Z.',
          rating: 5,
          comment: 'Qualité haut de gamme, exactement comme sur les photos. Nada Boutique ne déçoit jamais.',
          date: '2026-04-22',
        },
      ],
      isNew,
      isPromo,
      inStock: counter % 9 !== 0,
      popularity: 100 - counter * 2 + (counter % 5) * 10,
      createdAt: new Date(2026, 0, (counter * 6) % 28 + 1).toISOString(),
    };
  });
}

export const products: Product[] = buildProducts();

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products.filter((p) => p.id !== product.id).slice(0, limit);
}

export const allColors = Array.from(
  new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()
);
