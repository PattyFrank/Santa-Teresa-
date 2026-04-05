"use client";

import { Listing } from "@/lib/types";
import ListingCard from "./ListingCard";

interface FeaturedGridProps {
  listings: Listing[];
  title?: string;
  subtitle?: string;
}

export default function FeaturedGrid({
  listings,
  title = "Featured",
  subtitle,
}: FeaturedGridProps) {
  if (listings.length === 0) return null;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-driftwood">
            {title}
          </h2>
          {subtitle && (
            <p className="text-warm-gray mt-2 text-lg">{subtitle}</p>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
