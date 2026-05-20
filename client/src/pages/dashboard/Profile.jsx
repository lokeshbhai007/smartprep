import { useSelector } from "react-redux";

export default function Profile() {
  const { user } = useSelector((s) => s.auth);

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-8">Profile</h1>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-2xl font-bold text-violet-300">
            {user?.fullName?.[0] ?? "U"}
          </div>
          <div>
            <p className="text-white font-semibold">{user?.fullName}</p>
            <p className="text-sm text-zinc-400">{user?.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="px-4 py-3 rounded-xl bg-white/5">
            <p className="text-zinc-500 text-xs">Full Name</p>
            <p className="text-white mt-0.5">{user?.fullName}</p>
          </div>
          <div className="px-4 py-3 rounded-xl bg-white/5">
            <p className="text-zinc-500 text-xs">Email</p>
            <p className="text-white mt-0.5">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}