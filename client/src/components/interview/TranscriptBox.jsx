export default function TranscriptBox({ transcript }) {
  if (!transcript) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Your Answer</h3>
      <p className="text-sm text-zinc-200 leading-relaxed">{transcript}</p>
    </div>
  );
}