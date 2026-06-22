const accentMap = {
  emerald: {
    icon: "text-emerald-400",
    iconBg: "bg-emerald-400/10 ring-emerald-400/30",
    glow: "bg-emerald-500/20",
    border: "hover:border-emerald-400/30",
    tag: "group-hover:text-emerald-300 group-hover:border-emerald-400/40",
  },
  indigo: {
    icon: "text-indigo-400",
    iconBg: "bg-indigo-400/10 ring-indigo-400/30",
    glow: "bg-indigo-500/20",
    border: "hover:border-indigo-400/30",
    tag: "group-hover:text-indigo-300 group-hover:border-indigo-400/40",
  },
  sky: {
    icon: "text-sky-400",
    iconBg: "bg-sky-400/10 ring-sky-400/30",
    glow: "bg-sky-500/20",
    border: "hover:border-sky-400/30",
    tag: "group-hover:text-sky-300 group-hover:border-sky-400/40",
  },
};

export default function ProjectCard({ project }) {
  const Icon = project.icon;
  const accent = accentMap[project.accent] ?? accentMap.emerald;

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 ${accent.border} hover:shadow-2xl hover:shadow-black/30`}
    >
      <div
        className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${accent.glow}`}
      />

      <div className="relative z-10 flex h-full flex-col">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 ${accent.iconBg}`}
        >
          <Icon size={22} strokeWidth={2} className={accent.icon} />
        </span>

        <h3 className="mt-5 text-lg font-semibold text-slate-50 sm:text-xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-lg font-bold text-slate-50">{metric.value}</p>
              <p className="text-xs text-slate-500">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-md border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-400 transition-colors duration-200 ${accent.tag}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
