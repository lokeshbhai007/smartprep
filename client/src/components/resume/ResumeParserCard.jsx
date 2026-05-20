import { CheckCircle, AlertCircle } from "lucide-react";

export default function ResumeParserCard({ resume }) {
  if (!resume) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3">
      <div className="flex items-center gap-2">
        <CheckCircle size={18} className="text-emerald-400" />
        <span className="text-sm font-semibold text-white">Resume Parsed Successfully</span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="px-3 py-2 rounded-lg bg-white/5">
          <p className="text-zinc-500 text-xs mb-0.5">Resume ID</p>
          <p className="text-zinc-200 truncate font-mono text-xs">{resume.resumeId}</p>
        </div>
        <div className="px-3 py-2 rounded-lg bg-white/5">
          <p className="text-zinc-500 text-xs mb-0.5">Status</p>
          <p className="text-emerald-400 text-xs">Ready for analysis</p>
        </div>
      </div>
    </div>
  );
}