import { GraduationCap } from "lucide-react";

export default function EducationCard({ item }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-950/60 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
          <GraduationCap size={22} strokeWidth={2} />
        </span>
        <div>
          <h3 className="text-base font-semibold text-slate-50 sm:text-lg">{item.title}</h3>
          {(item.institution || item.period) && (
            <p className="mt-1 text-sm text-slate-400">
              {item.institution}
              {item.institution && item.period && (
                <span className="text-slate-600"> · </span>
              )}
              {item.period}
            </p>
          )}
          {item.gpa && (
            <p className="mt-1 text-xs font-medium text-emerald-400">GPA: {item.gpa}</p>
          )}
        </div>
      </div>
    </div>
  );
}
