import { Briefcase, CheckCircle2 } from "lucide-react";

export default function TimelineItem({ item, isLast }) {
  return (
    <div className="relative flex gap-6 sm:gap-8">
      <div className="flex flex-col items-center">
        <span
          className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
            item.current
              ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-400"
              : "border-white/10 bg-slate-900 text-slate-400"
          }`}
        >
          <Briefcase size={18} />
          {item.current && (
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
            </span>
          )}
        </span>
        {!isLast && <span className="mt-2 w-px flex-1 bg-gradient-to-b from-white/15 to-transparent" />}
      </div>

      <div className={`pb-14 ${isLast ? "pb-0" : ""} w-full`}>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">{item.role}</h3>
          {item.current && (
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-400 ring-1 ring-emerald-400/30">
              Current
            </span>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-emerald-400">
          {item.company} <span className="text-slate-600">•</span>{" "}
          <span className="text-slate-400">{item.period}</span>
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {item.summary}
        </p>

        <ul className="mt-5 space-y-2.5">
          {item.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
