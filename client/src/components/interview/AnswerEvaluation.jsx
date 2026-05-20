import { getScoreColor } from "../../utils/helpers";

const metrics = ["accuracy", "fluency", "confidence", "completeness"];

export default function AnswerEvaluation({ evaluation }) {
  if (!evaluation) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3">
      <h3 className="text-sm font-semibold text-white">Evaluation</h3>
      {metrics.map((m) => (
        <div key={m}>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-zinc-400 capitalize">{m}</span>
            <span className={getScoreColor(evaluation[m])}>{evaluation[m]}/100</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${evaluation[m]}%`,
                background: evaluation[m] >= 80 ? "#10b981" : evaluation[m] >= 60 ? "#f59e0b" : "#ef4444",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}