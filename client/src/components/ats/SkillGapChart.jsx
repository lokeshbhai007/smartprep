import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function SkillGapChart({ data = [] }) {
  if (!data.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold text-white mb-4">Skill Coverage</h3>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data}>
          <PolarGrid stroke="#ffffff10" />
          <PolarAngleAxis dataKey="skill" tick={{ fill: "#a1a1aa", fontSize: 12 }} />
          <Radar dataKey="score" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.2} />
          <Tooltip
            contentStyle={{ background: "#13131a", border: "1px solid #ffffff10", borderRadius: "8px" }}
            labelStyle={{ color: "#e4e4e7" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}