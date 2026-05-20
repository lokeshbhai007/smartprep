export default function Loader({ size = "md", text }) {
  const s = size === "lg" ? "w-10 h-10" : size === "sm" ? "w-4 h-4" : "w-6 h-6";
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${s} rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin`} />
      {text && <p className="text-sm text-zinc-400">{text}</p>}
    </div>
  );
}