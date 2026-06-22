import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import Container from "../ui/Container";
import useScrollPosition from "../../hooks/useScrollPosition";
import useActiveSection from "../../hooks/useActiveSection";
import { navLinks } from "../../data/siteData";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollPosition();
  const activeId = useActiveSection(sectionIds);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-black/20"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between sm:h-20">
          <a
            href="#home"
            className="group flex items-center gap-2 text-base font-semibold text-slate-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/30 transition-transform duration-300 group-hover:scale-105">
              <Terminal size={18} strokeWidth={2.2} />
            </span>
            <span className="hidden sm:inline">
              Haswanth<span className="text-emerald-400">.</span>dev
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-emerald-400/10 text-emerald-400"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20"
            >
              Let's Talk
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] p-2 text-slate-200 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </Container>

      <div
        className={`overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-400/10 text-emerald-400"
                    : "text-slate-300 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950"
          >
            Let's Talk
          </a>
        </Container>
      </div>
    </header>
  );
}
