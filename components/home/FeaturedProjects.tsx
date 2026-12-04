import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { sampleProjects } from "@/lib/data/sample-data";

export function FeaturedProjects() {
  const featured = sampleProjects.slice(0, 3);

  return (
    <section className="bg-cream-100 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Right now"
            title="Projects waiting for their missing piece"
            description="A small sample of what people are working on and what would help them cross the finish line."
            className="max-w-3xl"
          />
          <ButtonLink href="/projects" variant="outline" className="shrink-0">
            Explore all projects
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
