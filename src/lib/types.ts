export interface CaftanColor {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number;
  images: string[];
  colors: CaftanColor[];
  sizes: string[];
  description: string;
  composition: string[];
  sizeGuide: { size: string; poitrine: string; taille: string; longueur: string }[];
  rating: number;
  reviewsCount: number;
  reviews: ProductReview[];
  isNew?: boolean;
  isPromo?: boolean;
  inStock: boolean;
  popularity: number;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  postalCode: string;
  street: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'En préparation' | 'Expédiée' | 'Livrée' | 'Annulée';
  total: number;
  items: { productId: string; name: string; quantity: number; price: number }[];
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}
