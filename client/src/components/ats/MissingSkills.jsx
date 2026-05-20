import { AlertTriangle } from "lucide-react";

export default function MissingSkills({ skills = [] }) {
  if (!skills.length) return null;
  return (
    <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={16} className="text-yellow-400" />
        <h3 className="text-sm font-semibold text-white">Missing Skills</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((s, i) => (
          <span key={i} className="px-2.5 py-1 rounded-full text-xs bg-yellow-500/10 text-yellow-300 border border-yellow-500/20">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}