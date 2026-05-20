import { ChevronRight, RotateCcw, Flag } from "lucide-react";

export default function InterviewControls({ onNext, onSkip, onEnd, isLast }) {
  return (
    <div className="flex items-center justify-between pt-4 border-t border-white/5">
      <button
        onClick={onSkip}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
      >
        <RotateCcw size={14} /> Skip
      </button>
      <div className="flex items-center gap-2">
        <button
          onClick={onEnd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/5 border border-red-500/20 transition-all"
        >
          <Flag size={14} /> End Session
        </button>
        <button
          onClick={onNext}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-violet-600 hover:bg-violet-500 text-white transition-all"
        >
          {isLast ? "Finish" : "Next"} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}