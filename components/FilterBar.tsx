"use client";

interface FilterBarProps {
  tags: string[];
  activeTags: string[];
  onToggleTag: (tag: string) => void;
}

export default function FilterBar({
  tags,
  activeTags,
  onToggleTag,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const active = activeTags.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => onToggleTag(tag)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              active
                ? "bg-ocean text-white shadow-sm"
                : "bg-sand text-warm-gray hover:bg-sand-dark"
            }`}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
