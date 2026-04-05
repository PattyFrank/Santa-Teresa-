"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import listings from "@/data/listings.json";
import categories from "@/data/categories.json";
import { Listing, Category, CategoryInfo } from "@/lib/types";
import { filterListings, sortListings, getAllTags } from "@/lib/utils";
import ListingCard from "@/components/ListingCard";
import SearchInput from "@/components/SearchInput";

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-warm-gray">Loading...</div>}>
      <ExploreContent />
    </Suspense>
  );
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [search, setSearch] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "rating"
  >("featured");

  const allListings = listings as Listing[];

  useEffect(() => {
    setSearch(initialQuery);
  }, [initialQuery]);

  const tags = useMemo(() => {
    const base =
      activeCategory === "all"
        ? allListings
        : allListings.filter((l) => l.category === activeCategory);
    return getAllTags(base);
  }, [allListings, activeCategory]);

  const results = useMemo(() => {
    const filtered = filterListings(allListings, {
      category: activeCategory === "all" ? undefined : activeCategory,
      search: search || undefined,
      tags: activeTags.length > 0 ? activeTags : undefined,
    });
    return sortListings(filtered, sortBy);
  }, [allListings, activeCategory, search, activeTags, sortBy]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Explore Santa Teresa
          </h1>
          <SearchInput
            value={search}
            onChange={setSearch}
            className="max-w-2xl"
          />
        </div>
      </section>

      {/* Filters + Results */}
      <section className="py-8 bg-coconut min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
            <button
              onClick={() => {
                setActiveCategory("all");
                setActiveTags([]);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium shrink-0 transition-all ${
                activeCategory === "all"
                  ? "bg-ocean text-white"
                  : "bg-white text-warm-gray hover:bg-sand"
              }`}
            >
              All
            </button>
            {(categories as CategoryInfo[]).map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setActiveTags([]);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium shrink-0 transition-all ${
                  activeCategory === cat.id
                    ? "bg-ocean text-white"
                    : "bg-white text-warm-gray hover:bg-sand"
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-6">
              {tags.slice(0, 20).map((tag) => {
                const active = activeTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                      active
                        ? "bg-ocean text-white"
                        : "bg-sand text-warm-gray hover:bg-sand-dark"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}

          {/* Results header */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-warm-gray text-sm">
              {results.length} {results.length === 1 ? "result" : "results"}
              {search && (
                <span>
                  {" "}
                  for &ldquo;{search}&rdquo;
                </span>
              )}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-white border border-sand-dark rounded-lg px-3 py-2 text-sm text-driftwood outline-none focus:border-ocean"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>

          {/* Results grid */}
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-warm-gray text-lg mb-2">No results found.</p>
              <p className="text-warm-gray-light text-sm">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                  setActiveTags([]);
                }}
                className="mt-4 text-ocean hover:text-ocean-dark font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
