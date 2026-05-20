import { useSelector, useDispatch } from "react-redux";
import { generateResumeThunk } from "../../redux/jd/jdSlice";
import { useState } from "react";
import JDInput from "../../components/jd/JDInput";
import LatexOutput from "../../components/jd/LatexOutput";
import GapAnalysis from "../../components/jd/GapAnalysis";

export default function ResumeGenerator() {
  const dispatch = useDispatch();
  const { result, loading, error } = useSelector((s) => s.jd);
  const { current: resume } = useSelector((s) => s.resume);
  const [jd, setJd] = useState("");

  const handleGenerate = () => {
    if (!jd.trim()) return;
    if (!resume?.resumeId) return alert("Upload a resume first.");
    dispatch(generateResumeThunk({ resumeId: resume.resumeId, jd }));
  };

  return (
    <div className="p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">JD Resume Generator</h1>
        <p className="text-zinc-500 text-sm mt-1">Generate a tailored LaTeX resume from your JD</p>
      </div>
      <JDInput value={jd} onChange={setJd} />
      <button
        onClick={handleGenerate}
        disabled={!jd.trim() || loading}
        className="px-6 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
      >
        {loading ? "Generating…" : "Generate Resume"}
      </button>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      {result && (
        <div className="space-y-4">
          <GapAnalysis gaps={result.gaps} />
          <LatexOutput latexCode={result.latexCode} />
        </div>
      )}
    </div>
  );
}