import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import ContactForm from "../components/ui/ContactForm";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import { profile } from "../data/siteData";

const infoItems = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: null,
  },
];

const socials = [
  { icon: GithubIcon, label: "GitHub", href: profile.github },
  { icon: LinkedinIcon, label: "LinkedIn", href: profile.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something data-driven together"
          description="Have a role, project, or idea in mind? My inbox is open — I usually reply within a day or two."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <div>
                <h3 className="text-lg font-semibold text-slate-50">Contact details</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Prefer email? Reach out directly and I'll get back to you as
                  soon as I can.
                </p>

                <div className="mt-6 space-y-4">
                  {infoItems.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-950/60 text-emerald-400">
                          <Icon size={17} />
                        </span>
                        <div>
                          <p className="text-xs text-slate-500">{item.label}</p>
                          <p className="text-sm font-medium text-slate-200">{item.value}</p>
                        </div>
                      </div>
                    );
                    return item.href ? (
                      <a key={item.label} href={item.href} className="block transition-opacity hover:opacity-80">
                        {content}
                      </a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Find me elsewhere
                </p>
                <div className="mt-4 flex gap-3">
                  {socials.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-emerald-400/30 hover:text-emerald-400"
                      >
                        <Icon size={15} />
                        {social.label}
                        <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
