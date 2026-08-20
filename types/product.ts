export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  models: string[];
  colors: { name: string; hex: string }[];
  features: string[];
  description: string;
  image: string;
  images: string[];
  badge?: string;
};
