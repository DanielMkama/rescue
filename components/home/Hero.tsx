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
    <section className="bg-cream-100 py-6 sm:py-8">
      <Container>
        <ColumnLines
          columnWidth={80}
          columnCount={14}
          radialFadeStart={20}
          radialFadeEnd={75}
          className="rounded-3xl bg-moss-500 px-6 py-8 text-center text-cream-100 sm:px-14 sm:py-10"
        >
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-1.5 text-sm font-medium text-cream-100">
              <span className="h-2 w-2 rounded-full bg-gold" />
              No payments or platform fees.
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-3xl font-serif text-2xl leading-tight sm:text-3xl lg:text-4xl"
          >
            What&apos;s sitting unfinished in your garage, your drafts
            folder, or your to-do list?
          </motion.h1>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-3 max-w-3xl"
          >
            <p className="text-sm leading-relaxed text-cream-100/85 sm:text-base">
              A platform where people share projects they cannot finish
              alone or projects they&apos;ve abandoned, and others
              contribute skills, time, knowledge, tools, materials or
              connections.
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-cream-100 sm:text-base">
              The central question: What is missing, and who can help?
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 flex flex-col justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="/projects/new" variant="primary" size="md">
              I have unfinished projects
            </ButtonLink>
            <ButtonLink
              href="/offers/new"
              size="md"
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
