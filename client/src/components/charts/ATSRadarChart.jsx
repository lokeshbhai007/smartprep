import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from "recharts";

export default function ATSRadarChart({ data }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold text-white mb-3">ATS Radar</h3>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data}>
          <PolarGrid stroke="#ffffff10" />
          <PolarAngleAxis dataKey="area" tick={{ fill: "#a1a1aa", fontSize: 11 }} />
          <Radar name="Score" dataKey="score" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.25} />
          <Legend wrapperStyle={{ color: "#a1a1aa", fontSize: "12px" }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}