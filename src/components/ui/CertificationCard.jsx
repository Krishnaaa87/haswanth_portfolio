export default function CertificationCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-500/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
          <Icon size={22} strokeWidth={2} />
        </span>
        <div>
          <h3 className="text-base font-semibold text-slate-50 sm:text-lg">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-400">
            {item.issuer} <span className="text-slate-600">·</span> {item.year}
          </p>
        </div>
      </div>
    </div>
  );
}
