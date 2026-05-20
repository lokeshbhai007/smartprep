import { useState } from "react";
import { useDispatch } from "react-redux";
import { validateKeyThunk, saveKeyThunk } from "../../redux/apiKey/geminiSlice";
import { X } from "lucide-react";

export default function ApiKeyModal({ onClose }) {
  const dispatch = useDispatch();
  const [key, setKey] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!key.trim()) return;
    setLoading(true);
    const v = await dispatch(validateKeyThunk({ key }));
    if (v.payload?.valid) {
      await dispatch(saveKeyThunk({ key }));
      setStatus("saved");
    } else {
      setStatus("invalid");
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#13131a] border border-white/10 rounded-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
          <X size={18} />
        </button>
        <h2 className="text-lg font-semibold text-white mb-1">Gemini API Key</h2>
        <p className="text-sm text-zinc-400 mb-4">Enter your Google Gemini API key to enable AI features.</p>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="AIza..."
          className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 mb-3"
        />
        {status === "invalid" && <p className="text-red-400 text-xs mb-3">Invalid API key. Please check and retry.</p>}
        {status === "saved" && <p className="text-emerald-400 text-xs mb-3">Key saved successfully!</p>}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium transition-colors"
        >
          {loading ? "Validating..." : "Save Key"}
        </button>
      </div>
    </div>
  );
}