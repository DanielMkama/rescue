import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight, HandHeart, Wrench } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-100">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        <div className="animate-fade-up">
          <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">
            Every unfinished project has a missing piece
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] text-forest-800 sm:text-5xl lg:text-[3.4rem]">
            Some things just need a little help to get finished.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-forest-600/85 sm:text-lg">
            The Unfinished Project Rescue connects people with stalled
            projects to people willing to share time, skills, tools,
            materials, workspace or a connection &mdash; no buying, no
            selling, just people helping people finish what they started.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/projects/new" size="lg" className="group">
              I have an unfinished project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/offers/new" variant="outline" size="lg">
              I have something to offer
            </ButtonLink>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-forest-600/70">
            <span className="inline-flex items-center gap-2">
              <Wrench className="h-4 w-4 text-moss-600" /> No payments, ever
            </span>
            <span className="inline-flex items-center gap-2">
              <HandHeart className="h-4 w-4 text-moss-600" /> Help is voluntary
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border-subtle shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1508205065970-cad01cebebb4?q=80&w=1200&auto=format&fit=crop"
              alt="Two women embracing warmly, reflecting the generosity at the heart of the community"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border-subtle bg-white p-4 shadow-card sm:block">
            <p className="font-serif text-2xl text-forest-800">1,240+</p>
            <p className="text-xs text-forest-600/70">projects rescued together</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
