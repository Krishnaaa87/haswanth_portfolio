import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import BentoCard from "../components/ui/BentoCard";
import { skillCategories } from "../data/siteData";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Technical Stack"
          title="A toolkit built for full-stack, data-driven engineering"
          description="From backend services and database design to data visualization and agentic AI tooling — here's what I build with."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <BentoCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
