import { Lightbulb } from "lucide-react";

export default function ImprovementSuggestions({ suggestions = [] }) {
  if (!suggestions.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb size={16} className="text-violet-400" />
        <h3 className="text-sm font-semibold text-white">Improvement Suggestions</h3>
      </div>
      <ul className="space-y-2">
        {suggestions.map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-zinc-400">
            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}