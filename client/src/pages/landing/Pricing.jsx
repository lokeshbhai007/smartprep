import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: ["3 resume uploads/month", "5 ATS analyses/month", "3 mock interviews/month", "Basic reports"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹499",
    period: "per month",
    features: ["Unlimited uploads", "Unlimited ATS analyses", "Unlimited mock interviews", "Full reports & history", "JD resume generator", "Priority support"],
    cta: "Start Pro",
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-black text-white mb-3">Simple Pricing</h1>
        <p className="text-zinc-400">Bring your own Gemini API key — no hidden AI costs</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map(({ name, price, period, features, cta, highlight }) => (
          <div
            key={name}
            className={`rounded-2xl border p-8 ${
              highlight
                ? "border-violet-500/40 bg-violet-500/5 shadow-[0_0_40px_rgba(124,58,237,0.15)]"
                : "border-white/10 bg-white/5"
            }`}
          >
            {highlight && (
              <div className="inline-block px-3 py-1 rounded-full text-xs bg-violet-600 text-white font-medium mb-4">
                Most Popular
              </div>
            )}
            <h2 className="text-xl font-bold text-white">{name}</h2>
            <div className="mt-3 mb-6">
              <span className="text-4xl font-black text-white">{price}</span>
              <span className="text-zinc-500 text-sm ml-2">{period}</span>
            </div>
            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                  <Check size={14} className="text-violet-400" /> {f}
                </li>
              ))}
            </ul>
            <Link
              to="/register"
              className={`block text-center py-2.5 rounded-xl font-medium text-sm transition-all ${
                highlight
                  ? "bg-violet-600 hover:bg-violet-500 text-white"
                  : "border border-white/10 hover:border-white/20 text-zinc-300"
              }`}
            >
              {cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}