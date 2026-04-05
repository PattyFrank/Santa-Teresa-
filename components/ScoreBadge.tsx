import { getScoreBgColor } from "@/lib/utils";
import { AreaStat } from "@/lib/types";

export default function ScoreBadge({ stat }: { stat: AreaStat }) {
  return (
    <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm">
      <span className="text-xl">{stat.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-warm-gray uppercase tracking-wider">
          {stat.label}
        </div>
        <div className="text-sm font-medium text-driftwood truncate">
          {stat.detail}
        </div>
      </div>
      <div
        className={`${getScoreBgColor(stat.score)} text-white text-sm font-bold w-8 h-8 rounded-lg flex items-center justify-center`}
      >
        {stat.score}
      </div>
    </div>
  );
}
