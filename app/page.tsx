import Hero from "@/components/Hero";
import AreaStats from "@/components/AreaStats";
import CategoryCard from "@/components/CategoryCard";
import FeaturedGrid from "@/components/FeaturedGrid";
import ListingCard from "@/components/ListingCard";
import categories from "@/data/categories.json";
import listings from "@/data/listings.json";
import { Listing, CategoryInfo } from "@/lib/types";
import Link from "next/link";

export default function HomePage() {
  const allListings = listings as Listing[];
  const featured = allListings.filter((l) => l.featured).slice(0, 8);
  const deals = allListings.filter((l) => l.discount).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Area Stats */}
      <AreaStats />

      {/* Categories */}
      <section className="py-16 bg-coconut">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-driftwood mb-2">
            Explore Santa Teresa
          </h2>
          <p className="text-warm-gray text-lg mb-8">
            Everything you need for the perfect tropical experience
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(categories as CategoryInfo[]).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="bg-sand-light">
        <FeaturedGrid
          listings={featured}
          title="Top Picks"
          subtitle="Hand-picked favorites from our local experts"
        />
      </section>

      {/* Deals */}
      {deals.length > 0 && (
        <section className="py-16 bg-coconut">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-driftwood">
                  Deals & Offers
                </h2>
                <p className="text-warm-gray mt-2 text-lg">
                  Save on the best experiences in Santa Teresa
                </p>
              </div>
              <Link
                href="/explore"
                className="hidden sm:inline-flex items-center gap-1 text-ocean hover:text-ocean-dark font-medium transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deals.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Santa Teresa */}
      <section className="py-20 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
              Why Santa Teresa?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Tucked away on Costa Rica&apos;s Nicoya Peninsula, Santa Teresa is
              where jungle meets the sea. World-class surf, incredible food, a
              thriving wellness scene, and one of the most welcoming communities
              you&apos;ll ever find.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: "🏄", label: "World-Class Surf", detail: "365 days/year" },
                { icon: "🧘", label: "Yoga & Wellness", detail: "50+ studios" },
                { icon: "🍽", label: "Amazing Food", detail: "100+ restaurants" },
                { icon: "☀️", label: "Tropical Climate", detail: "28°C average" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="font-semibold mt-2">{item.label}</h3>
                  <p className="text-white/50 text-sm">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
