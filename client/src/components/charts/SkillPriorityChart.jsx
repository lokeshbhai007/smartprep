import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = ["#ef4444", "#f59e0b", "#10b981", "#06b6d4", "#7c3aed"];

export default function SkillPriorityChart({ data }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold text-white mb-3">Skill Priority</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" barSize={12}>
          <XAxis type="number" tick={{ fill: "#a1a1aa", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
          <YAxis dataKey="skill" type="category" tick={{ fill: "#a1a1aa", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
          <Tooltip contentStyle={{ background: "#13131a", border: "1px solid #ffffff10", borderRadius: "8px" }} labelStyle={{ color: "#e4e4e7" }} />
          <Bar dataKey="priority" radius={[0, 4, 4, 0]}>
            {data?.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}