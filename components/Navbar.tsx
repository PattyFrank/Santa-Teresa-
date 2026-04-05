"use client";

import Link from "next/link";
import { useState } from "react";
import categories from "@/data/categories.json";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-charcoal text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🌊</span>
            <span className="font-display text-xl font-bold tracking-tight">
              Santa Teresa
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.id}`}
                className="px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <span className="mr-1">{cat.icon}</span>
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Explore CTA */}
          <Link
            href="/explore"
            className="hidden md:inline-flex items-center gap-1 bg-sunset hover:bg-sunset-dark text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Explore All
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="px-4 py-3 space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <span>{cat.icon}</span>
                {cat.name}
              </Link>
            ))}
            <Link
              href="/explore"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1 bg-sunset hover:bg-sunset-dark text-white px-4 py-2 rounded-full text-sm font-medium transition-colors mt-3"
            >
              Explore All
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
