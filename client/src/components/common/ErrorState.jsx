import { AlertCircle } from "lucide-react";

export default function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20">
        <AlertCircle className="text-red-400" size={28} />
      </div>
      <div>
        <p className="text-white font-semibold">{title}</p>
        {message && <p className="text-sm text-zinc-400 mt-1">{message}</p>}
      </div>
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-zinc-300 transition">
          Try again
        </button>
      )}
    </div>
  );
}