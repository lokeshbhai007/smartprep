const sections = [
  {
    title: "ATS Resume Analyzer",
    features: [
      "Layer 1: Keyword extraction, section completeness, formatting (60 marks)",
      "Layer 2: Gemini semantic evaluation — relevance, achievements, experience quality (40 marks)",
      "Missing skills detection",
      "Strong & weak section breakdown",
      "Improvement suggestions",
    ],
  },
  {
    title: "AI Voice Mock Interview",
    features: [
      "Questions generated from your resume, skills, and JD",
      "5 modes: Technical, Behavioral, HR, Situational, Mixed",
      "Real-time speech-to-text via Web Speech API",
      "4-metric evaluation: Accuracy, Fluency, Confidence, Completeness",
      "AI-rewritten professional answers",
    ],
  },
  {
    title: "JD Resume Generator",
    features: [
      "Reorders resume bullets for the target job",
      "Improves bullet points with AI",
      "Gap analysis between your profile and the JD",
      "Clean LaTeX output — no server PDF generation",
    ],
  },
];

export default function Features() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20 space-y-16">
      <div className="text-center">
        <h1 className="text-4xl font-black text-white mb-3">Features</h1>
        <p className="text-zinc-400">Everything SmartPrep offers to accelerate your career</p>
      </div>
      {sections.map(({ title, features }) => (
        <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-xl font-bold text-white mb-5">{title}</h2>
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}