import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function InterviewPerformance({ data }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold text-white mb-3">Interview Performance</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={14}>
          <XAxis dataKey="label" tick={{ fill: "#a1a1aa", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#a1a1aa", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
          <Tooltip
            contentStyle={{ background: "#13131a", border: "1px solid #ffffff10", borderRadius: "8px" }}
            labelStyle={{ color: "#e4e4e7" }}
          />
          <Bar dataKey="score" fill="#7c3aed" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}