import { getScoreColor } from "../../utils/helpers";

export default function ScoreBadge({ score, size = "sm" }) {
  const cls = size === "lg" ? "text-lg px-4 py-1.5" : "text-xs px-2.5 py-0.5";
  return (
    <span className={`${cls} rounded-full font-semibold border ${getScoreColor(score)} border-current/30 bg-current/10`}>
      {score}
    </span>
  );
}