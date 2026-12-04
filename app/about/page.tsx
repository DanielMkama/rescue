import Image from "next/image";
import Link from "next/link";
import {
  Ban,
  Coins,
  HandHeart,
  Lock,
  Scale,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const principles = [
  {
    icon: Coins,
    title: "No payments, ever",
    description:
      "Nothing is bought or sold between members. Help is given and received, never invoiced.",
  },
  {
    icon: Trophy,
    title: "No leaderboards or points",
    description:
      "We don't rank how generous anyone is. There's no score to climb, no badges for helping more than someone else.",
  },
  {
    icon: Ban,
    title: "Not a freelancing marketplace",
    description:
      "This isn't a place to find clients or gigs. If you're looking to hire or be hired, this isn't the right tool.",
  },
  {
    icon: HandHeart,
    title: "Generosity stays voluntary",
    description:
      "Nobody is obligated to help, and nobody is owed help. Every connection here is something someone chose to offer.",
  },
  {
    icon: Lock,
    title: "Private by default",
    description:
      "Exact addresses, phone numbers and emails are never shown publicly. You control what the people you connect with can see.",
  },
  {
    icon: ShieldCheck,
    title: "Moderated, not anonymous",
    description:
      "Every project and offer can be reported, and flagged content is reviewed by real people before it stays up.",
  },
];

const whoItsFor = [
  {
    title: "Project creators",
    description:
      "People with something unfinished, like a half-built boat, a half-written book, or a half-wired garden, who are missing one specific thing to keep going.",
    cta: { href: "/projects/new", label: "Submit your project" },
  },
  {
    title: "Contributors",
    description:
      "People with time, skills, tools, materials, workspace or connections to spare, looking for a way to put them toward something real.",
    cta: { href: "/offers/new", label: "Offer what you can give" },
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">
              About the project
            </p>
            <h1 className="font-serif text-4xl leading-tight text-forest-800 sm:text-5xl">
              Every unfinished project has a missing piece.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-600/85 sm:text-lg">
              People abandon projects for all kinds of reasons, but it&apos;s
              rarely because the whole thing was too hard. Usually it&apos;s one
              thing: a skill they never learned, a tool they don&apos;t own, an
              hour they can&apos;t find, or someone who could point them in the
              right direction. Someone else, nearby, often already has that
              exact piece.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-600/85">
              The Unfinished Project Rescue exists to put those two people in
              touch, online, and once a month in person at{" "}
              <Link href="/rescue-day" className="underline decoration-moss-400 underline-offset-4">
                Rescue Day
              </Link>
              .
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1508204152195-1ce799200f89?q=80&w=1200&auto=format&fit=crop"
              alt="Portrait of a woman standing in front of greenery"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Two sides, one community"
            title="You can be a creator, a contributor, or both"
            description="Most people end up being both eventually, bringing their own unfinished project one month, and showing up to help with someone else's the next."
            align="center"
            className="mx-auto max-w-3xl"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {whoItsFor.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-border-subtle bg-cream-100 p-7"
              >
                <h3 className="font-serif text-xl text-forest-800">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-forest-600/80">
                  {item.description}
                </p>
                <ButtonLink
                  href={item.cta.href}
                  variant="outline"
                  size="sm"
                  className="mt-6 self-start"
                >
                  {item.cta.label}
                </ButtonLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-forest-800 py-20 text-cream-100 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss-300">
              Our principles
            </p>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              What this platform is, and deliberately isn&apos;t
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/80">
              We&apos;ve turned down features that would have made this feel more
              like a typical startup product, because they would have worked
              against the reason people show up here in the first place.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-cream-100/15 bg-cream-100/5 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-100/10 text-moss-300">
                  <principle.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-serif text-lg">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/75">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-200 py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle">
            <Image
              src="https://images.unsplash.com/photo-1537481860079-ee459befe7e5?q=80&w=1200&auto=format&fit=crop"
              alt="Two friends leaning against a wall together, smiling"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="Safety and trust"
              title="Built so showing up feels safe, not risky"
            />
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-forest-700">
              <li className="flex items-start gap-3">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-moss-600" />
                Public, approximate locations only, never an exact
                address, shown without your consent.
              </li>
              <li className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-moss-600" />
                Contact details stay private until you choose to share them
                with someone you&apos;ve connected with.
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-moss-600" />
                Every project, offer, and message can be reported, and our
                admin team reviews flagged content by hand.
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 text-center sm:py-24">
        <Container>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-forest-800 sm:text-4xl">
            Ready to see what&apos;s unfinished nearby?
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/projects" size="lg">
              Explore projects
            </ButtonLink>
            <ButtonLink href="/rescue-day" variant="outline" size="lg">
              See the next Rescue Day
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
