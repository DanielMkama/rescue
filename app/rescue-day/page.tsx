"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Backpack,
  Calendar,
  HandHeart,
  MapPin,
  MessageSquareText,
  PackageSearch,
  Shield,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/rescue-day/EventCard";
import { RegistrationForm } from "@/components/rescue-day/RegistrationForm";
import { Faq } from "@/components/rescue-day/Faq";
import { rescueDayEvents } from "@/lib/data/sample-data";

const steps = [
  {
    icon: Backpack,
    title: "Show up with what you've got",
    description:
      "Bring the project itself, or photos and a description if it can't travel. No polish required.",
  },
  {
    icon: MessageSquareText,
    title: "Tell the room what's stuck",
    description:
      "A short, informal walk-around. Say what you're working on and what's standing in the way.",
  },
  {
    icon: Users,
    title: "Get matched on the spot",
    description:
      "People with relevant tools, skills or time find you, or you find them browsing what's needed.",
  },
  {
    icon: Wrench,
    title: "Work on it together",
    description:
      "Some fixes happen right there in the room. Others turn into a connection you follow up with later.",
  },
];

const whoCanAttend = [
  {
    icon: PackageSearch,
    title: "People bringing a project",
    description:
      "Any unfinished project, any stage. You don't need to have posted it on the platform beforehand.",
  },
  {
    icon: HandHeart,
    title: "People offering help",
    description:
      "Bring a skill, a toolbox, a spare afternoon, or just curiosity. Many contributors come with nothing to fix of their own.",
  },
];

const whatToBring = [
  "The project itself, if it's portable — or photos/video and a short description if it isn't",
  "Any tools or materials you think you'll need (there's a shared table, but it's not fully stocked)",
  "A phone or notepad to exchange contact details with anyone you connect with",
  "Tools or skills you're willing to lend, if you're coming to help",
  "A reusable mug — coffee and tea are provided, disposable cups aren't",
];

export default function RescueDayPage() {
  const [selectedEventId, setSelectedEventId] = useState(rescueDayEvents[0].id);
  const nextEvent = rescueDayEvents[0];

  const scrollToRegister = (eventId?: string) => {
    if (eventId) setSelectedEventId(eventId);
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="bg-cream-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">
                The physical heart of the project
              </p>
              <h1 className="font-serif text-4xl leading-tight text-forest-800 sm:text-5xl">
                Rescue Day: a monthly gathering for unfinished things
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-600/85 sm:text-lg">
                Once a month, people bring their stalled projects into one
                room &mdash; and people with tools, skills and time show up to
                meet them. No tickets, no fees, just people and the things
                they haven&apos;t finished yet.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => scrollToRegister(nextEvent.id)}>
                  Register: I&apos;m bringing a project
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToRegister(nextEvent.id)}
                >
                  Register: I&apos;m offering help
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-forest-600/80">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-moss-600" />
                  Next: {new Date(nextEvent.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-moss-600" />
                  {nextEvent.venue}, {nextEvent.neighborhood}
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1716399233137-5f18a8e3520d?q=80&w=1200&auto=format&fit=crop"
                alt="A group of people gathered together, talking and connecting at a community event"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Four steps, no agenda beyond getting things moving"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-forest-800">
                  <step.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <p className="mt-5 font-serif text-sm text-moss-600">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-serif text-lg text-forest-800">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest-600/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-200 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Who can attend"
            title="Everyone is welcome to show up"
            description="You can take on either role, or both — plenty of people arrive with a stalled project and also know how to help someone else with theirs."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {whoCanAttend.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-subtle bg-white p-6 shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-moss-50 text-moss-700">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-serif text-lg text-forest-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-600/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Upcoming dates"
            title="Reserve a spot at the next gathering"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rescueDayEvents.map((event) => (
              <EventCard key={event.id} event={event} onSelect={scrollToRegister} />
            ))}
          </div>
        </Container>
      </section>

      <section id="register" className="scroll-mt-20 bg-cream-200 py-20 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Registration"
            title="Reserve your spot"
            description="Demo note: this form isn't connected to a database yet, so submitting it won't actually reserve anything — but it will show you exactly how it will work."
          />
          <div className="mt-8">
            <RegistrationForm
              events={rescueDayEvents}
              selectedEventId={selectedEventId}
              onEventChange={setSelectedEventId}
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Before you go" title="What to bring" />
            <ul className="mt-6 space-y-3">
              {whatToBring.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-forest-700">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-moss-500" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border-subtle bg-cream-100 p-5 text-sm leading-relaxed text-forest-700">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-moss-600" />
              <p>
                Rescue Day is always held at a public venue with other people
                around. We don&apos;t share attendees&apos; exact addresses or private
                contact details &mdash; connections made here stay between
                the people involved, and anything that feels off can be
                reported afterward through the platform.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Questions" title="Frequently asked" />
            <div className="mt-6">
              <Faq />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
