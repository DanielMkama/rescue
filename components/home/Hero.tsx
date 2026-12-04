"use client";

import * as motion from "motion/react-client";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ColumnLines } from "@/components/ui/column-lines";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="bg-cream-100 py-16 sm:py-20">
      <Container>
        <ColumnLines
          columnWidth={80}
          columnCount={14}
          radialFadeStart={20}
          radialFadeEnd={75}
          className="rounded-3xl bg-moss-500 px-8 py-14 text-center text-cream-100 sm:px-16"
        >
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-1.5 text-sm font-medium text-cream-100">
              <span className="h-2 w-2 rounded-full bg-gold" />
              No payments or platform fees.
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-2xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            What&apos;s sitting unfinished in your garage, your drafts
            folder, or your to-do list?
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/85 sm:text-lg"
          >
            A community platform that connects people with unfinished
            projects to people willing to contribute time, skills,
            knowledge, tools, materials, workspace or connections,
            with no buying or selling involved.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="/projects/new" variant="primary" size="lg">
              I have unfinished projects
            </ButtonLink>
            <ButtonLink
              href="/offers/new"
              size="lg"
              className="border border-cream-100/40 bg-transparent text-cream-100 hover:bg-cream-100/10"
            >
              I can offer something
            </ButtonLink>
          </motion.div>
        </ColumnLines>
      </Container>
    </section>
  );
}
