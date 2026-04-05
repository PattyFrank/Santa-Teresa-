import { Listing, Category } from "./types";

export function filterListings(
  listings: Listing[],
  filters: {
    category?: Category;
    search?: string;
    tags?: string[];
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    featured?: boolean;
  }
): Listing[] {
  return listings.filter((listing) => {
    if (filters.category && listing.category !== filters.category) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !listing.title.toLowerCase().includes(q) &&
        !listing.description.toLowerCase().includes(q) &&
        !listing.tags.some((t) => t.toLowerCase().includes(q))
      )
        return false;
    }
    if (filters.tags && filters.tags.length > 0) {
      if (!filters.tags.some((t) => listing.tags.includes(t))) return false;
    }
    if (filters.minPrice && listing.price.amount < filters.minPrice)
      return false;
    if (filters.maxPrice && listing.price.amount > filters.maxPrice)
      return false;
    if (filters.minRating && listing.rating < filters.minRating) return false;
    if (filters.featured && !listing.featured) return false;
    return true;
  });
}

export function sortListings(
  listings: Listing[],
  sortBy: "price-asc" | "price-desc" | "rating" | "featured"
): Listing[] {
  const sorted = [...listings];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price.amount - b.price.amount);
    case "price-desc":
      return sorted.sort((a, b) => b.price.amount - a.price.amount);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "featured":
      return sorted.sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      );
    default:
      return sorted;
  }
}

export function getAllTags(listings: Listing[]): string[] {
  const tagSet = new Set<string>();
  listings.forEach((l) => l.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

export function getListingsByCategory(
  listings: Listing[],
  category: Category
): Listing[] {
  return listings.filter((l) => l.category === category);
}

export function getDiscountedPrice(listing: Listing): number | null {
  if (!listing.discount) return null;
  return Math.round(listing.price.amount * (1 - listing.discount / 100));
}

export function formatPrice(amount: number, currency: string = "USD"): string {
  return `$${amount}`;
}

export function getScoreColor(score: number): string {
  if (score >= 8) return "text-jungle-light";
  if (score >= 6) return "text-ocean";
  if (score >= 4) return "text-sunset";
  return "text-coral";
}

export function getScoreBgColor(score: number): string {
  if (score >= 8) return "bg-jungle-light";
  if (score >= 6) return "bg-ocean";
  if (score >= 4) return "bg-sunset";
  return "bg-coral";
}
