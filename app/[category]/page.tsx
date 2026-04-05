"use client";

import { useParams } from "next/navigation";
import { useState, useMemo } from "react";
import listings from "@/data/listings.json";
import categories from "@/data/categories.json";
import { Listing, Category, CategoryInfo } from "@/lib/types";
import { getListingsByCategory, getAllTags, sortListings } from "@/lib/utils";
import ListingCard from "@/components/ListingCard";
import FilterBar from "@/components/FilterBar";
import Link from "next/link";

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params.category as Category;
  const category = (categories as CategoryInfo[]).find(
    (c) => c.id === categoryId
  );

  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "rating"
  >("featured");

  const categoryListings = useMemo(
    () => getListingsByCategory(listings as Listing[], categoryId),
    [categoryId]
  );

  const tags = useMemo(() => getAllTags(categoryListings), [categoryListings]);

  const filtered = useMemo(() => {
    let result = categoryListings;
    if (activeTags.length > 0) {
      result = result.filter((l) =>
        activeTags.some((t) => l.tags.includes(t))
      );
    }
    return sortListings(result, sortBy);
  }, [categoryListings, activeTags, sortBy]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  if (!category) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-driftwood mb-4">
            Category not found
          </h1>
          <Link
            href="/"
            className="text-ocean hover:text-ocean-dark font-medium"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 to-charcoal/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">{category.name}</span>
          </div>
          <span className="text-4xl mb-2 block">{category.icon}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3">
            {category.name}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            {category.description}
          </p>
          <p className="text-white/50 text-sm mt-3">
            {filtered.length} {filtered.length === 1 ? "listing" : "listings"}{" "}
            found
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-10 bg-coconut">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="overflow-x-auto">
              <FilterBar
                tags={tags}
                activeTags={activeTags}
                onToggleTag={toggleTag}
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-white border border-sand-dark rounded-lg px-3 py-2 text-sm text-driftwood outline-none focus:border-ocean shrink-0"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-warm-gray text-lg">
                No listings match your filters.
              </p>
              <button
                onClick={() => setActiveTags([])}
                className="mt-4 text-ocean hover:text-ocean-dark font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
