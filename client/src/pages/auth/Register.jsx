import { useNavigate } from "react-router-dom";
import RegisterForm from "../../components/auth/RegisterForm";

export default function Register() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#0d0d14] border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="text-zinc-500 text-sm mt-1">Start your interview prep journey</p>
      </div>
      <RegisterForm onSuccess={() => navigate("/dashboard")} />
    </div>
  );
}