import { Trophy, Clock, MessageSquare } from "lucide-react";
import { getScoreColor } from "../../utils/helpers";

export default function SessionReport({ report }) {
  if (!report) return null;
  const overall = Math.round(
    report.answers?.reduce((acc, a) => acc + (a.evaluation?.accuracy + a.evaluation?.fluency + a.evaluation?.confidence + a.evaluation?.completeness) / 4, 0) / (report.answers?.length || 1)
  );
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="text-yellow-400" size={24} />
        <h2 className="text-xl font-bold text-white">Session Report</h2>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 rounded-xl bg-white/5">
          <p className={`text-3xl font-bold ${getScoreColor(overall)}`}>{overall}</p>
          <p className="text-xs text-zinc-500 mt-1">Overall Score</p>
        </div>
        <div className="text-center p-4 rounded-xl bg-white/5">
          <p className="text-3xl font-bold text-cyan-400">{report.answers?.length || 0}</p>
          <p className="text-xs text-zinc-500 mt-1">Questions</p>
        </div>
        <div className="text-center p-4 rounded-xl bg-white/5">
          <p className="text-3xl font-bold text-violet-400">{report.type || "Mixed"}</p>
          <p className="text-xs text-zinc-500 mt-1">Type</p>
        </div>
      </div>
    </div>
  );
}