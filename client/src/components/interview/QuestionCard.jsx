import { HelpCircle } from "lucide-react";

export default function QuestionCard({ question, index, type }) {
  return (
    <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-6">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-violet-500/10 mt-0.5">
          <HelpCircle size={16} className="text-violet-400" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-zinc-500">Question {index ?? 1}</span>
            {type && (
              <span className="px-2 py-0.5 rounded-full text-xs bg-violet-500/10 text-violet-300 border border-violet-500/20">
                {type}
              </span>
            )}
          </div>
          <p className="text-white text-base leading-relaxed">{question}</p>
        </div>
      </div>
    </div>
  );
}