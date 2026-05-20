import { useDispatch, useSelector } from "react-redux";
import { generateResumeThunk } from "../../redux/jd/jdSlice";
import JDInput from "./JDInput";
import { useState } from "react";
import { Wand2 } from "lucide-react";

export default function ResumeGeneratorForm({ resumeId }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.jd);
  const [jd, setJd] = useState("");

  const handleGenerate = () => {
    if (!jd.trim()) return;
    dispatch(generateResumeThunk({ resumeId, jd }));
  };

  return (
    <div className="space-y-4">
      <JDInput value={jd} onChange={setJd} />
      <button
        onClick={handleGenerate}
        disabled={!jd.trim() || loading}
        className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
      >
        <Wand2 size={16} /> {loading ? "Generating…" : "Generate Resume"}
      </button>
    </div>
  );
}