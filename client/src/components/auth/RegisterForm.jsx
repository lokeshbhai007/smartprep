import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function RegisterForm({ onSuccess }) {
  const { register, loading, error } = useAuth();
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form);
    if (result.meta.requestStatus === "fulfilled") onSuccess?.();
  };

  const f = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    className: "w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors text-sm",
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Full Name</label>
        <input type="text" required placeholder="John Doe" {...f("fullName")} />
      </div>
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Email</label>
        <input type="email" required placeholder="you@example.com" {...f("email")} />
      </div>
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Password</label>
        <input type="password" required placeholder="••••••••" {...f("password")} />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-medium text-sm transition-colors"
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>
      <p className="text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link to="/login" className="text-violet-400 hover:text-violet-300 transition-colors">
          Login
        </Link>
      </p>
    </form>
  );
}