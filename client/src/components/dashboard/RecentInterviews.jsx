import { Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate, getScoreColor } from "../../utils/helpers";

export default function RecentInterviews({ interviews = [] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Recent Interviews</h3>
        <Link to="/interview/history" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
          View all <ChevronRight size={12} />
        </Link>
      </div>
      {interviews.length === 0 ? (
        <p className="text-sm text-zinc-500 text-center py-6">No interviews yet</p>
      ) : (
        <div className="space-y-3">
          {interviews.slice(0, 5).map((i) => (
            <div key={i._id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm text-white">{i.type} Interview</p>
                <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                  <Clock size={11} /> {formatDate(i.createdAt)}
                </p>
              </div>
              <span className={`text-sm font-semibold ${getScoreColor(i.score)}`}>{i.score}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}