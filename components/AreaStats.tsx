import ScoreBadge from "./ScoreBadge";
import areaStats from "@/data/area-stats.json";
import { AreaStat } from "@/lib/types";

export default function AreaStats() {
  return (
    <section className="bg-sand py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {(areaStats as AreaStat[]).map((stat) => (
            <ScoreBadge key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
