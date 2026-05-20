import { Link } from "react-router-dom";
import { Brain, Mic, FileText, Wand2, ArrowRight, Sparkles } from "lucide-react";

const features = [
  { icon: Brain, title: "ATS Analyzer", desc: "2-layer AI scoring with Gemini semantic evaluation", color: "text-violet-400", bg: "bg-violet-500/10" },
  { icon: Mic, title: "Voice Mock Interview", desc: "Real-time speech recognition + AI evaluation", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { icon: FileText, title: "Resume Parsing", desc: "Cloudinary-powered PDF upload and structured parsing", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: Wand2, title: "JD Resume Generator", desc: "Tailored LaTeX resume from any job description", color: "text-yellow-400", bg: "bg-yellow-500/10" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* BG blobs */}
      <div className="absolute top-[-10%] left-[30%] w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] left-[-5%] w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-xs font-medium mb-8">
          <Sparkles size={12} /> AI-Powered Interview Preparation
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-6">
          Land Your Dream Job<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
            with AI Precision
          </span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Analyze your resume ATS score, practice with voice mock interviews, and generate tailored resumes — all powered by Gemini AI.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to="/register"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]"
          >
            Start Free <ArrowRight size={16} />
          </Link>
          <Link
            to="/features"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white transition-all"
          >
            See Features
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-center text-white mb-12">Everything you need to prepare</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc, color, bg }) => (
            <div
              key={title}
              className="group rounded-2xl border border-white/5 bg-white/3 hover:border-white/10 hover:bg-white/5 p-6 transition-all"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon size={20} className={color} />
              </div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pb-28 text-center">
        <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-12">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to ace your next interview?</h2>
          <p className="text-zinc-400 mb-8">Join thousands of job seekers preparing smarter with SmartPrep</p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all"
          >
            Get Started Free <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}