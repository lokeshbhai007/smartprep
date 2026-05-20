import { FileText, ExternalLink } from "lucide-react";

export default function ResumePreview({ cloudinaryUrl }) {
  if (!cloudinaryUrl) return null;

  return (
    
    <a  href={cloudinaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-500/40 transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
          <FileText size={18} className="text-violet-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">View Full Resume</p>
          <p className="text-xs text-zinc-500 mt-0.5">Opens PDF in new tab</p>
        </div>
      </div>
      <ExternalLink size={16} className="text-zinc-500 group-hover:text-violet-400 transition-colors" />
    </a>
  );
}