export default function GapAnalysis({ gaps = [] }) {
  if (!gaps.length) return null;
  return (
    <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
      <h3 className="text-sm font-semibold text-white mb-3">Gap Analysis</h3>
      <ul className="space-y-2">
        {gaps.map((g, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-orange-300">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
            {g}
          </li>
        ))}
      </ul>
    </div>
  );
}