export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      {Icon && (
        <div className="p-4 rounded-full bg-white/5 border border-white/10">
          <Icon className="text-zinc-400" size={28} />
        </div>
      )}
      <div>
        <p className="text-white font-semibold">{title}</p>
        {description && <p className="text-sm text-zinc-400 mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}