"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import { RescueDayEvent } from "@/types";
import {
  rescueDayRegistrationSchema,
  RescueDayRegistrationInput,
} from "@/lib/validations/rescue-day";
import { isDemoMode } from "@/lib/utils/demo-mode";
import { Button } from "@/components/ui/Button";

const roleOptions: { value: RescueDayRegistrationInput["role"]; label: string }[] = [
  { value: "project", label: "I'm bringing an unfinished project" },
  { value: "help", label: "I'm coming to offer help" },
  { value: "both", label: "Both — I have a project and skills to share" },
];

export function RegistrationForm({
  events,
  selectedEventId,
  onEventChange,
}: {
  events: RescueDayEvent[];
  selectedEventId: string;
  onEventChange: (eventId: string) => void;
}) {
  const [submitted, setSubmitted] = useState<
    (RescueDayRegistrationInput & { eventId: string }) | null
  >(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RescueDayRegistrationInput>({
    resolver: zodResolver(rescueDayRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      details: "",
    } as RescueDayRegistrationInput,
  });

  const onSubmit = async (data: RescueDayRegistrationInput) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted({ ...data, eventId: selectedEventId });
  };

  const selectedEvent = events.find((e) => e.id === submitted?.eventId);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-moss-200 bg-moss-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-moss-600" />
        <h3 className="mt-4 font-serif text-xl text-forest-800">
          You&apos;re (almost) registered, {submitted.name.split(" ")[0]}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-forest-600/80">
          {selectedEvent
            ? `We've noted you down for ${selectedEvent.title} on ${new Date(
                selectedEvent.date
              ).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
              })}.`
            : "We've noted your registration."}{" "}
          A confirmation would normally be sent to {submitted.email}.
        </p>
        {isDemoMode && (
          <p className="mx-auto mt-4 flex max-w-md items-start gap-2 rounded-xl border border-gold/30 bg-gold/10 p-3 text-left text-xs text-forest-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            Demo mode: this site isn&apos;t connected to a database yet, so
            nothing was actually saved. Once Supabase is wired up, this form
            will reserve a real spot.
          </p>
        )}
        <Button
          variant="outline"
          size="sm"
          className="mt-6"
          onClick={() => {
            setSubmitted(null);
            reset();
          }}
        >
          Register someone else
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-border-subtle bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-forest-800">
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register("name")}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-clay">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-forest-800">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-clay">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="eventId" className="text-sm font-medium text-forest-800">
          Which date?
        </label>
        <select
          id="eventId"
          value={selectedEventId}
          onChange={(e) => onEventChange(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
        >
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.title} &mdash;{" "}
              {new Date(event.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
              })}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-forest-800">
          How will you take part?
        </legend>
        <div className="mt-2 space-y-2">
          {roleOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2.5 rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-700 has-[:checked]:border-moss-500 has-[:checked]:bg-moss-50"
            >
              <input
                type="radio"
                value={option.value}
                {...register("role")}
                className="h-4 w-4 accent-moss-600"
              />
              {option.label}
            </label>
          ))}
        </div>
        {errors.role && (
          <p className="mt-1 text-xs text-clay">{errors.role.message}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="details" className="text-sm font-medium text-forest-800">
          Anything else? <span className="font-normal text-forest-600/60">(optional)</span>
        </label>
        <textarea
          id="details"
          rows={3}
          {...register("details")}
          placeholder="e.g. what your project is, or what skills/tools you can bring"
          className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
        />
        {errors.details && (
          <p className="mt-1 text-xs text-clay">{errors.details.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Registering..." : "Reserve my spot"}
      </Button>
    </form>
  );
}
