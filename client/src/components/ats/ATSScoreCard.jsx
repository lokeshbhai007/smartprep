import { getScoreColor, getScoreBg } from "../../utils/helpers";
import { scoreLabel } from "../../utils/scoreCalculator";

export default function ATSScoreCard({ score }) {
  const pct = score?.totalScore ?? 0;
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col items-center gap-4">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff10" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="42" fill="none"
            stroke={pct >= 80 ? "#10b981" : pct >= 60 ? "#f59e0b" : "#ef4444"}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${getScoreColor(pct)}`}>{pct}</span>
          <span className="text-xs text-zinc-500">/ 100</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-white font-semibold">{scoreLabel(pct)}</p>
        <p className="text-xs text-zinc-500 mt-1">ATS Compatibility Score</p>
      </div>
      <div className="w-full grid grid-cols-2 gap-3">
        <div className="text-center px-3 py-2 rounded-lg bg-white/5">
          <p className="text-lg font-bold text-cyan-400">{score?.keywordScore ?? 0}</p>
          <p className="text-xs text-zinc-500">Keyword</p>
        </div>
        <div className="text-center px-3 py-2 rounded-lg bg-white/5">
          <p className="text-lg font-bold text-violet-400">{score?.semanticScore ?? 0}</p>
          <p className="text-xs text-zinc-500">Semantic</p>
        </div>
      </div>
    </div>
  );
}