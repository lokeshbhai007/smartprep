import { Mic, MicOff, Square } from "lucide-react";
import { useVoice } from "../../hooks/useVoice";
import { useSpeechRecognition } from "../../hooks/useSpeechRecognition";

export default function VoiceRecorder({ onResult }) {
  const { isRecording, startRecording, stopRecording } = useVoice();
  const { transcript, listening, startListening, stopListening, resetTranscript } = useSpeechRecognition();

  const handleStart = () => {
    resetTranscript();
    startRecording();
    startListening();
  };

  const handleStop = () => {
    stopRecording();
    stopListening();
    onResult?.(transcript);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center">
        {!isRecording ? (
          <button
            onClick={handleStart}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-colors"
          >
            <Mic size={18} /> Start Recording
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-medium transition-colors animate-pulse"
          >
            <Square size={18} /> Stop Recording
          </button>
        )}
      </div>
      {(transcript || isRecording) && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 min-h-[80px]">
          <p className="text-sm text-zinc-300 leading-relaxed">
            {transcript || <span className="text-zinc-500">Listening…</span>}
          </p>
        </div>
      )}
    </div>
  );
}