import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PenLine, Users, HandHeart } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    title: "Share what's unfinished",
    description:
      "Post your stalled project in a few minutes. Tell people what you've already done and what's standing in the way.",
  },
  {
    icon: Users,
    title: "Get matched with people who can help",
    description:
      "Contributors nearby browse what's needed and reach out with what they can offer, whether that's an hour, a tool or an introduction.",
  },
  {
    icon: HandHeart,
    title: "Collaborate, finish, celebrate",
    description:
      "Connect privately, coordinate the help, and share your progress with the community as the project moves forward.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Three simple steps, no services bought or sold"
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-forest-800">
                <step.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <p className="mt-5 font-serif text-sm text-moss-600">Step {index + 1}</p>
              <h3 className="mt-2 font-serif text-xl text-forest-800">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-600/80">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
