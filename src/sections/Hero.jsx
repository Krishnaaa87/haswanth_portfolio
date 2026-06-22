import { ArrowRight, Mail, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import Container from "../components/ui/Container";
import { profile } from "../data/siteData";

const stats = [
  { label: "Years building software", value: "4+" },
  { label: "Production systems shipped", value: "10+" },
  { label: "Records processed daily", value: "5M+" },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left: copy */}
          <div className="section-fade flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-emerald-400">
              <Sparkles size={13} />
              Open to new opportunities
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              I build <span className="text-gradient">robust, scalable</span>{" "}
              data-driven systems.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I'm <span className="text-slate-200 font-medium">{profile.name}</span>, a{" "}
              {profile.role.toLowerCase()} who turns complex data into
              full-stack web applications, scalable backend systems, and
              clear, interactive visualizations — with a growing focus on
              agentic, AI-driven engineering workflows.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                View Projects
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.06]"
              >
                Contact Me
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm text-slate-400 transition-colors hover:border-emerald-400/30 hover:text-slate-200"
            >
              <Mail size={15} className="text-emerald-400" />
              <a
                href={`mailto:${profile.email}`}
                onClick={(e) => e.stopPropagation()}
                className="font-mono text-[13px] tracking-tight hover:text-emerald-400"
              >
                {profile.email}
              </a>
              <span className="text-slate-600">{copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}</span>
            </button>

            <div className="mt-12 grid w-full grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-slate-50 sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual */}
          <div className="section-fade [animation-delay:150ms]">
            <TerminalCard />
          </div>
        </div>
      </Container>
    </section>
  );
}

function TerminalCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-emerald-500/10 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">developer.ts</span>
        </div>
        <div className="space-y-1.5 px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
          <p><span className="text-purple-400">const</span> <span className="text-sky-300">developer</span> = {"{"}</p>
          <p className="pl-4"><span className="text-emerald-300">name:</span> <span className="text-amber-200">"Haswanth Krishna D."</span>,</p>
          <p className="pl-4"><span className="text-emerald-300">role:</span> <span className="text-amber-200">"Full-Stack Engineer"</span>,</p>
          <p className="pl-4"><span className="text-emerald-300">focus:</span> [</p>
          <p className="pl-8"><span className="text-amber-200">"scalable systems"</span>,</p>
          <p className="pl-8"><span className="text-amber-200">"data visualization"</span>,</p>
          <p className="pl-8"><span className="text-amber-200">"agentic AI workflows"</span>,</p>
          <p className="pl-4">],</p>
          <p className="pl-4">
            <span className="text-emerald-300">stack:</span> <span className="text-sky-300">getStack</span>
            (<span className="text-amber-200">"full"</span>),
          </p>
          <p className="pl-4"><span className="text-emerald-300">available:</span> <span className="text-pink-400">true</span>,</p>
          <p>{"}"}</p>
          <p className="mt-3 flex items-center gap-2 text-slate-500">
            <span className="text-emerald-400">❯</span>
            <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400/80" />
          </p>
        </div>
      </div>
    </div>
  );
}
