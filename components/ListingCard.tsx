import Link from "next/link";
import { Listing } from "@/lib/types";
import { formatPrice, getDiscountedPrice } from "@/lib/utils";

export default function ListingCard({ listing }: { listing: Listing }) {
  const discountedPrice = getDiscountedPrice(listing);

  return (
    <Link
      href={`/${listing.category}/${listing.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Discount badge */}
        {listing.discount && (
          <div className="absolute top-3 left-3 bg-coral text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {listing.discount}% OFF
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-3 right-3 bg-charcoal/70 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
          {listing.subcategory}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg text-driftwood group-hover:text-ocean transition-colors">
          {listing.title}
        </h3>

        <p className="text-warm-gray text-sm mt-1 line-clamp-2 flex-1">
          {listing.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {listing.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-sand px-2 py-0.5 rounded-full text-warm-gray"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom row: rating + price */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-sand">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <span className="text-sunset text-sm">★</span>
            <span className="text-sm font-medium text-driftwood">
              {listing.rating.toFixed(1)}
            </span>
            <span className="text-xs text-warm-gray-light">
              ({listing.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="text-right">
            {discountedPrice ? (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-warm-gray-light line-through">
                  {formatPrice(listing.price.amount)}
                </span>
                <span className="text-lg font-bold text-ocean">
                  {formatPrice(discountedPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-ocean">
                {formatPrice(listing.price.amount)}
              </span>
            )}
            <span className="text-xs text-warm-gray-light">
              /{listing.price.period}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
