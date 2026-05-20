import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function LatexOutput({ latexCode }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(latexCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!latexCode) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d0d14] p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white">LaTeX Resume</h3>
        <button onClick={copy} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors">
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap overflow-auto max-h-96 leading-relaxed">
        {latexCode}
      </pre>
    </div>
  );
}