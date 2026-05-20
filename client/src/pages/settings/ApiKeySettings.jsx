import { useState } from "react";
import ApiKeyModal from "../../components/auth/ApiKeyModal";
import { useSelector } from "react-redux";
import { Key, CheckCircle, XCircle } from "lucide-react";

export default function ApiKeySettings() {
  const [showModal, setShowModal] = useState(false);
  const { isSet, isValid } = useSelector((s) => s.gemini);

  return (
    <div className="p-8 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">API Key Settings</h1>
        <p className="text-zinc-500 text-sm mt-1">Manage your Gemini API key for AI features</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-violet-500/10">
            <Key size={20} className="text-violet-400" />
          </div>
          <div>
            <p className="text-white font-medium">Gemini API Key</p>
            <p className="text-sm text-zinc-400 mt-1">Required for AI-powered ATS analysis and interview evaluation</p>
            <div className="flex items-center gap-2 mt-2">
              {isSet ? (
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <CheckCircle size={12} /> Key configured
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  <XCircle size={12} /> No key set
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors"
        >
          {isSet ? "Update Key" : "Add Key"}
        </button>
      </div>
      {showModal && <ApiKeyModal onClose={() => setShowModal(false)} />}
    </div>
  );
}