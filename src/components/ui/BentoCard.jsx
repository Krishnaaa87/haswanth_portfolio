export default function BentoCard({ category }) {
  const CategoryIcon = category.categoryIcon;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:shadow-xl hover:shadow-emerald-500/5 sm:p-7 ${category.span}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${category.accent} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <div className="absolute inset-0 bg-grid opacity-[0.4] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_0%,transparent_100%)]" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-950/60 text-emerald-400 shadow-inner transition-transform duration-300 group-hover:scale-110">
              <CategoryIcon size={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-50">{category.title}</h3>
              <p className="text-xs text-slate-500">{category.description}</p>
            </div>
          </div>
          {category.featured && (
            <span className="hidden items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-flex">
              2026 focus
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {category.skills.map((skill) => (
            <SkillPill key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillPill({ skill }) {
  const Icon = skill.icon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/50 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-emerald-400/40 hover:bg-slate-950/80 hover:text-emerald-300">
      <Icon size={13} strokeWidth={2} className="text-emerald-400" />
      {skill.name}
    </span>
  );
}
