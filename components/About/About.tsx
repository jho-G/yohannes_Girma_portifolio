import { HighlightKeywords } from "@/components/HighlightKeywords";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";

const TECH_KEYWORDS = ["Django", "REST APIs"];

export function About() {
  return (
    <section
      id="about"
      aria-label="About"
      className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center md:px-10"
    >
      <SectionHeading
        className="mb-6"
        eyebrow="Who I am"
        title="About Me"
        highlight="Me"
      />
      <ScrollReveal delay={0.15}>
        <p className="text-lg text-muted-foreground">
          Computer Science student at Adama Science and Technology University,
          currently working as a Full-Stack Developer at TilaHealth — building
          and shipping production features across the stack. My core focus is
          backend engineering with{" "}
          <HighlightKeywords
            text="Django and REST APIs"
            keywords={TECH_KEYWORDS}
          />
          , and I bring that same rigour to the frontend when the product needs it.
        </p>
        <p className="text-lg text-muted-foreground">
          I care about code that is readable, systems that are reliable, and
          products that actually ship. Outside of work I spend time on personal
          projects — from landing pages to full hospitality platforms — because
          the fastest way to get better is to keep building.
        </p>
      </ScrollReveal>
    </section>
  );
}
