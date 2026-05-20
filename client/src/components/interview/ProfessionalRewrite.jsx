import { Sparkles } from "lucide-react";

export default function ProfessionalRewrite({ rewrite }) {
  if (!rewrite) return null;
  return (
    <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={16} className="text-cyan-400" />
        <h3 className="text-sm font-semibold text-white">AI Improved Answer</h3>
      </div>
      <p className="text-sm text-cyan-200 leading-relaxed">{rewrite}</p>
    </div>
  );
}