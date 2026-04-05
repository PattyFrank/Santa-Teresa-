import Link from "next/link";
import categories from "@/data/categories.json";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌊</span>
              <span className="font-display text-xl font-bold text-white">
                Santa Teresa
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Your ultimate guide to Santa Teresa, Costa Rica. Discover the best
              stays, dining, surf, and experiences in this tropical paradise.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${cat.id}`}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              More
            </h4>
            <ul className="space-y-2">
              {categories.slice(4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${cat.id}`}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Santa Teresa
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Nicoya Peninsula, Costa Rica</li>
              <li>Pura Vida lifestyle</li>
              <li>Year-round tropical weather</li>
              <li>World-class surf breaks</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Santa Teresa Guide. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <span>Made with Pura Vida</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
