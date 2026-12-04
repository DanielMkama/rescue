import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Quote } from "lucide-react";

const stories = [
  {
    quote:
      "I'd had the canoe half-built in my garage for two years. Someone from Rescue Day taught me to fiberglass it in one afternoon.",
    name: "Marcus T.",
    role: "Project creator",
  },
  {
    quote:
      "I had a spare soldering iron and a Saturday free. Helping with the garden irrigation took three hours and meant everything to them.",
    name: "Dao N.",
    role: "Contributor",
  },
  {
    quote:
      "I came to offer editing help and left with three new people to collaborate with on future documentaries.",
    name: "Priya K.",
    role: "Contributor & creator",
  },
];

export function CommunitySection() {
  return (
    <section className="bg-cream-200 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Generosity, not transactions"
          title="A community built on giving, not scorekeeping"
          description="There are no leaderboards, no points and no payments here. Just people choosing, voluntarily, to help each other finish things."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="flex h-full flex-col rounded-2xl border border-border-subtle bg-white p-6 shadow-soft"
            >
              <Quote className="h-5 w-5 text-moss-400" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-forest-700">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-border-subtle pt-4 text-sm">
                <span className="font-medium text-forest-800">{story.name}</span>
                <span className="text-forest-600/70"> &middot; {story.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
