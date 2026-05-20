import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#0d0d14] border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="text-zinc-500 text-sm mt-1">Sign in to your SmartPrep account</p>
      </div>
      <LoginForm onSuccess={() => navigate("/dashboard")} />
    </div>
  );
}