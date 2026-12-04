import Image from "next/image";
import { Calendar, MapPin, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { upcomingRescueDay } from "@/lib/data/sample-data";

export function RescueDayIntro() {
  const event = upcomingRescueDay;
  const eventDate = new Date(event.date);

  return (
    <section className="bg-forest-800 py-20 text-cream-100 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-cream-100/10">
          <Image
            src="https://images.unsplash.com/photo-1716399233137-5f18a8e3520d?q=80&w=1200&auto=format&fit=crop"
            alt="A group of people gathered together, talking and connecting at a community event"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss-300">
            The physical heart of the project
          </p>
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
            Rescue Day: a monthly gathering for unfinished things
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream-100/80">
            Once a month, people bring their stalled projects into one room
            &mdash; and people with tools, skills and time show up to meet
            them. Some of the best matches happen face to face.
          </p>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-cream-100/15 bg-cream-100/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 text-sm text-cream-100/85">
              <p className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-moss-300" />
                {eventDate.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                &middot; {event.startTime}&ndash;{event.endTime}
              </p>
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-moss-300" />
                {event.venue}, {event.neighborhood}
              </p>
              <p className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-moss-300" />
                {event.registered} of {event.capacity} spots filled
              </p>
            </div>
            <ButtonLink href="/rescue-day" variant="secondary" className="shrink-0">
              Reserve a spot
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
