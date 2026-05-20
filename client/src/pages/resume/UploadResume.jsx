import { useState } from "react";
import ResumeUpload from "../../components/resume/ResumeUpload";
import ResumeParserCard from "../../components/resume/ResumeParserCard";
import ResumePreview from "../../components/resume/ResumePreview";

export default function UploadResume() {
  const [uploaded, setUploaded] = useState(null);

  return (
    <div className="p-8 space-y-6 max-w-6xl h-[453px]">
      <div>
        <h1 className="text-2xl font-bold text-white">Upload Resume</h1>
        <p className="text-zinc-500 text-sm mt-1">Upload your PDF resume to get started</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Left — upload + parser card + view button */}
        <div className="space-y-4">
          <ResumeUpload onSuccess={setUploaded} />
          {uploaded && (
            <>
              <ResumeParserCard resume={uploaded} />
              <ResumePreview cloudinaryUrl={uploaded.cloudinaryUrl} />
            </>
          )}
        </div>

        {/* Right — parsed text only */}
        {uploaded?.parsedText ? (
          <ParsedTextPanel parsedText={uploaded.parsedText} />
        ) : (
          <div className="hidden lg:flex items-center justify-center min-h-[200px] rounded-xl border border-dashed border-white/10 text-zinc-600 text-sm">
            Parsed text will appear here
          </div>
        )}
      </div>
    </div>
  );
}

function ParsedTextPanel({ parsedText }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 sticky top-6">
      <div className="px-4 py-3 border-b border-white/10">
        <span className="text-sm font-semibold text-zinc-300">Parsed Text</span>
      </div>
      <div className="px-4 py-4">
        <pre className="text-xs text-zinc-400 whitespace-pre-wrap font-mono leading-relaxed h-[453px] overflow-auto">
          {parsedText}
        </pre>
      </div>
    </div>
  );
}