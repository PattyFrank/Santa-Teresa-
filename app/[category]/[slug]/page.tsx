"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import listings from "@/data/listings.json";
import categories from "@/data/categories.json";
import { Listing, CategoryInfo } from "@/lib/types";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";
import ListingCard from "@/components/ListingCard";

export default function ListingDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const categoryId = params.category as string;

  const allListings = listings as Listing[];
  const listing = allListings.find(
    (l) => l.slug === slug && l.category === categoryId
  );
  const category = (categories as CategoryInfo[]).find(
    (c) => c.id === categoryId
  );

  if (!listing || !category) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-driftwood mb-4">
            Listing not found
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

  const discountedPrice = getDiscountedPrice(listing);
  const related = allListings
    .filter((l) => l.category === listing.category && l.id !== listing.id)
    .slice(0, 4);

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href={`/${category.id}`}
                className="hover:text-white transition-colors"
              >
                {category.name}
              </Link>
              <span>/</span>
              <span className="text-white">{listing.title}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image gallery strip */}
      {listing.images.length > 1 && (
        <div className="bg-charcoal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex gap-2 overflow-x-auto">
              {listing.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${listing.title} ${i + 1}`}
                  className="w-24 h-16 object-cover rounded-lg shrink-0 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-10 bg-coconut">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-driftwood">
                    {listing.title}
                  </h1>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <span className="text-sunset">★</span>
                      <span className="font-medium">
                        {listing.rating.toFixed(1)}
                      </span>
                      <span className="text-warm-gray-light text-sm">
                        ({listing.reviewCount} reviews)
                      </span>
                    </div>
                    <span className="text-warm-gray-light">·</span>
                    <span className="text-warm-gray text-sm">
                      {listing.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {listing.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-sand px-3 py-1 rounded-full text-sm text-warm-gray"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2 className="font-display text-xl font-semibold text-driftwood mb-3">
                  About
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  {listing.longDescription}
                </p>
              </div>

              {/* Amenities */}
              {listing.amenities && listing.amenities.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                  <h2 className="font-display text-xl font-semibold text-driftwood mb-3">
                    Amenities & Features
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {listing.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-warm-gray"
                      >
                        <span className="w-1.5 h-1.5 bg-ocean rounded-full" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hours */}
              {listing.hours && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h2 className="font-display text-xl font-semibold text-driftwood mb-3">
                    Hours
                  </h2>
                  <p className="text-warm-gray">{listing.hours}</p>
                </div>
              )}
            </div>

            {/* Sidebar - Booking card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
                {/* Price */}
                <div className="mb-4">
                  {listing.discount && (
                    <span className="inline-block bg-coral text-white text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                      {listing.discount}% OFF
                    </span>
                  )}
                  <div className="flex items-baseline gap-2">
                    {discountedPrice ? (
                      <>
                        <span className="text-3xl font-bold text-ocean">
                          {formatPrice(discountedPrice)}
                        </span>
                        <span className="text-lg text-warm-gray-light line-through">
                          {formatPrice(listing.price.amount)}
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold text-ocean">
                        {formatPrice(listing.price.amount)}
                      </span>
                    )}
                    <span className="text-warm-gray">
                      /{listing.price.period}
                    </span>
                  </div>
                </div>

                {/* Book button */}
                <a
                  href={listing.bookingUrl || "#"}
                  className="block w-full bg-sunset hover:bg-sunset-dark text-white text-center py-3.5 rounded-full font-semibold transition-colors mb-4"
                >
                  Book Now
                </a>

                {/* Contact */}
                {listing.contact && (
                  <div className="border-t border-sand pt-4 space-y-3">
                    <h3 className="font-semibold text-driftwood text-sm">
                      Contact
                    </h3>
                    {listing.contact.website && (
                      <a
                        href={listing.contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-ocean hover:text-ocean-dark"
                      >
                        🌐 Website
                      </a>
                    )}
                    {listing.contact.instagram && (
                      <a
                        href={`https://instagram.com/${listing.contact.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-ocean hover:text-ocean-dark"
                      >
                        📸 @{listing.contact.instagram}
                      </a>
                    )}
                    {listing.contact.email && (
                      <a
                        href={`mailto:${listing.contact.email}`}
                        className="flex items-center gap-2 text-sm text-ocean hover:text-ocean-dark"
                      >
                        ✉️ {listing.contact.email}
                      </a>
                    )}
                    {listing.contact.phone && (
                      <a
                        href={`tel:${listing.contact.phone}`}
                        className="flex items-center gap-2 text-sm text-ocean hover:text-ocean-dark"
                      >
                        📞 {listing.contact.phone}
                      </a>
                    )}
                  </div>
                )}

                {/* Location */}
                <div className="border-t border-sand pt-4 mt-4">
                  <h3 className="font-semibold text-driftwood text-sm mb-1">
                    Location
                  </h3>
                  <p className="text-sm text-warm-gray">{listing.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-12 bg-sand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-driftwood mb-6">
              More in {category.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
