export type Category =
  | "stays"
  | "dining"
  | "surf"
  | "wellness"
  | "activities"
  | "nightlife"
  | "coworking"
  | "shopping";

export interface Listing {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: Category;
  subcategory: string;
  image: string;
  images: string[];
  price: {
    amount: number;
    currency: string;
    period: string;
  };
  discount?: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  location: string;
  featured: boolean;
  bookingUrl?: string;
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
    instagram?: string;
  };
  amenities?: string[];
  hours?: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  icon: string;
  image: string;
  color: string;
}

export interface AreaStat {
  label: string;
  score: number;
  detail: string;
  icon: string;
}
