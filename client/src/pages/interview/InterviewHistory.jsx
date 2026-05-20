import { useEffect } from "react";
import { useInterview } from "../../hooks/useInterview";
import { Clock, Award } from "lucide-react";
import { formatDate, getScoreColor } from "../../utils/helpers";

export default function InterviewHistory() {
  const { history, fetchHistory, loading } = useInterview();

  useEffect(() => { fetchHistory(); }, []);

  return (
    <div className="p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Interview History</h1>
        <p className="text-zinc-500 text-sm mt-1">All your past mock interview sessions</p>
      </div>
      {loading ? <p className="text-zinc-400 text-sm">Loading…</p> : (
        <div className="space-y-3">
          {history.length === 0 ? (
            <p className="text-zinc-500 text-sm">No sessions yet. Start your first mock interview!</p>
          ) : history.map((i) => (
            <div key={i._id} className="flex items-center justify-between px-5 py-4 rounded-xl border border-white/10 bg-white/5">
              <div>
                <p className="text-white text-sm font-medium">{i.type} Interview</p>
                <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                  <Clock size={11} /> {formatDate(i.createdAt)} · {i.questions?.length ?? 0} questions
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Award size={14} className={getScoreColor(i.score)} />
                <span className={`font-bold ${getScoreColor(i.score)}`}>{i.score ?? "—"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}