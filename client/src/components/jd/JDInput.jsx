export default function JDInput({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm text-zinc-400 mb-1.5">Job Description</label>
      <textarea
        rows={10}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 text-sm resize-none transition-colors"
        placeholder="Paste the job description here…"
      />
    </div>
  );
}