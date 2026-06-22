import { Mail, Terminal, ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { profile, navLinks } from "../../data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-slate-950">
      <Container className="py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2 text-base font-semibold text-slate-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/30">
                <Terminal size={18} strokeWidth={2.2} />
              </span>
              Haswanth<span className="text-emerald-400">.</span>dev
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {profile.role} building robust, scalable, data-driven systems —
              from enterprise dashboards to AI-agentic workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Navigate</h3>
              <ul className="mt-3 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-emerald-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-200">Connect</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    <Mail size={14} /> Email
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    <LinkedinIcon size={14} /> LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <a
            href="#home"
            className="group inline-flex h-fit items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-emerald-400/30 hover:text-emerald-400"
          >
            Back to top
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-slate-600">Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
}
