import { CheckCircle, XCircle } from "lucide-react";

export default function StrongWeakSection({ strong = [], weak = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle size={16} className="text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Strong Sections</h3>
        </div>
        <ul className="space-y-1.5">
          {strong.map((s, i) => (
            <li key={i} className="text-sm text-emerald-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <XCircle size={16} className="text-red-400" />
          <h3 className="text-sm font-semibold text-white">Weak Sections</h3>
        </div>
        <ul className="space-y-1.5">
          {weak.map((s, i) => (
            <li key={i} className="text-sm text-red-300 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}