import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import TimelineItem from "../components/ui/TimelineItem";
import { experience } from "../data/siteData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Career Journey"
          title="Experience"
          description="A track record of shipping enterprise-grade software — from optimized backend systems to advanced, data-rich frontend experiences."
        />

        <div className="mx-auto mt-16 max-w-3xl">
          {experience.map((item, index) => (
            <TimelineItem key={item.id} item={item} isLast={index === experience.length - 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
