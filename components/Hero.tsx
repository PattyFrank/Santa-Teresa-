"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import categories from "@/data/categories.json";
import Link from "next/link";

export default function Hero() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/explore?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Santa Teresa Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          Discover
          <br />
          <span className="text-sunset">Santa Teresa</span>
        </h1>
        <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
          Your guide to Costa Rica&apos;s most magical beach town. Find the best
          stays, restaurants, surf breaks, and hidden gems.
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <svg
              className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray-light"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stays, dining, surf, activities..."
              className="w-full pl-14 pr-32 py-4 bg-white/95 backdrop-blur-sm rounded-full text-driftwood placeholder:text-warm-gray-light outline-none text-lg shadow-xl"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-sunset hover:bg-sunset-dark text-white px-6 py-2.5 rounded-full font-medium transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.id}`}
              className="bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white px-4 py-2 rounded-full text-sm font-medium transition-all"
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
