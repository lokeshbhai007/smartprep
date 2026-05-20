import { FileText, Brain, Mic, TrendingUp } from "lucide-react";

const cards = [
  { label: "Resumes Uploaded", icon: FileText, key: "resumes", color: "text-violet-400", bg: "bg-violet-500/10" },
  { label: "ATS Analyses", icon: Brain, key: "analyses", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { label: "Mock Interviews", icon: Mic, key: "interviews", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Avg. ATS Score", icon: TrendingUp, key: "avgScore", color: "text-yellow-400", bg: "bg-yellow-500/10" },
];

export default function StatsCards({ stats = {} }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ label, icon: Icon, key, color, bg }) => (
        <div key={key} className="rounded-xl border border-white/10 bg-white/5 p-5 flex items-start gap-4">
          <div className={`p-2.5 rounded-xl ${bg}`}>
            <Icon size={18} className={color} />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{stats[key] ?? 0}</p>
            <p className="text-xs text-zinc-500 mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}