import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import EducationCard from "../components/ui/EducationCard";
import CertificationCard from "../components/ui/CertificationCard";
import { education, certifications } from "../data/siteData";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Grounded in formal study, sharpened by hands-on certification"
          description="Academic foundations paired with current, hands-on credentials in agentic AI engineering."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Education
            </h3>
            <div className="mt-5 space-y-4">
              {education.map((item) => (
                <EducationCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Certifications <span className="text-emerald-400">— Anthropic, 2026</span>
            </h3>
            <div className="mt-5 space-y-4">
              {certifications.map((item) => (
                <CertificationCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
