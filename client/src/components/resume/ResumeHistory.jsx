import { useSelector } from "react-redux";
import { FileText, Calendar } from "lucide-react";
import { formatDate } from "../../utils/helpers";

export default function ResumeHistoryList({ onSelect }) {
  const { history, loading } = useSelector((s) => s.resume);

  if (loading) return <p className="text-zinc-400 text-sm">Loading history…</p>;
  if (!history?.length) return <p className="text-zinc-500 text-sm">No resumes uploaded yet.</p>;

  return (
    <div className="space-y-3">
      {history.map((r) => (
        <div
          key={r._id}
          onClick={() => onSelect?.(r)}
          className="flex items-center gap-4 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/30 cursor-pointer transition-all"
        >
          <div className="p-2 rounded-lg bg-violet-500/10">
            <FileText size={16} className="text-violet-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{r.filename || "Resume"}</p>
            <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
              <Calendar size={11} /> {formatDate(r.createdAt)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}