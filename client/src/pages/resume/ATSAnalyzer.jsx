import { useState } from "react";
import { useATS } from "../../hooks/useATS";
import { useSelector } from "react-redux";
import ATSScoreCard from "../../components/ats/ATSScoreCard";
import MissingSkills from "../../components/ats/MissingSkills";
import StrongWeakSection from "../../components/ats/StrongWeakSection";
import ImprovementSuggestions from "../../components/ats/ImprovementSuggestions";
import SkillGapChart from "../../components/ats/SkillGapChart";
import { SALARY_BANDS } from "../../utils/constants";
import { toast } from "react-toastify";

export default function ATSAnalyzer() {
  const { analyze, result, loading, error } = useATS();
  const { current: resume } = useSelector((s) => s.resume);
  const [form, setForm] = useState({ jd: "", targetRole: "", salaryBand: "" });

  const handleSubmit = (e) => {
  e.preventDefault();
  if (!resume?.resumeId) {
    toast.warn("Please upload a resume first.");
    return;
  }
  analyze({ ...form, resumeId: resume.resumeId });
};

  return (
    <div className="p-8 space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">ATS Analyzer</h1>
        <p className="text-zinc-500 text-sm mt-1">Check your resume's ATS compatibility score</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">Job Description</label>
          <textarea
            rows={6}
            required
            value={form.jd}
            onChange={(e) => setForm({ ...form, jd: e.target.value })}
            placeholder="Paste the job description here…"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 text-sm resize-none transition-colors"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-zinc-400 mb-1.5">Target Role</label>
            <input
              required
              value={form.targetRole}
              onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
              placeholder="e.g. Frontend Engineer"
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1.5">Salary Band</label>
            <select
              required
              value={form.salaryBand}
              onChange={(e) => setForm({ ...form, salaryBand: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg bg-[#0d0d14] border border-white/10 text-white focus:outline-none focus:border-violet-500 text-sm"
            >
              <option value="">Select band</option>
              {SALARY_BANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium transition-colors"
        >
          {loading ? "Analyzing…" : "Analyze Resume"}
        </button>
      </form>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ATSScoreCard score={result} />
          <div className="lg:col-span-2 space-y-4">
            <MissingSkills skills={result.missingSkills} />
            <StrongWeakSection strong={result.strongSections} weak={result.weakSections} />
            <ImprovementSuggestions suggestions={result.suggestions} />
          </div>
        </div>
      )}
    </div>
  );
}