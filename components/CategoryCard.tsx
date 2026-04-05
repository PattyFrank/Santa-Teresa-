import Link from "next/link";
import { CategoryInfo } from "@/lib/types";

export default function CategoryCard({ category }: { category: CategoryInfo }) {
  return (
    <Link
      href={`/${category.id}`}
      className="group relative rounded-2xl overflow-hidden aspect-[3/2] flex items-end"
    >
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
      <div className="relative p-5 w-full">
        <span className="text-2xl">{category.icon}</span>
        <h3 className="font-display text-xl font-bold text-white mt-1">
          {category.name}
        </h3>
        <p className="text-white/70 text-sm mt-0.5 line-clamp-1">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
