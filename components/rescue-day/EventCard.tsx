import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { RescueDayEvent } from "@/types";
import { Button } from "@/components/ui/Button";

export function EventCard({
  event,
  onSelect,
}: {
  event: RescueDayEvent;
  onSelect?: (eventId: string) => void;
}) {
  const date = new Date(event.date);
  const spotsLeft = event.capacity - event.registered;
  const fillPct = Math.min(
    100,
    Math.round((event.registered / event.capacity) * 100)
  );

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-white p-6 shadow-soft">
      <div>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-moss-600">
          {date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <h3 className="mt-1 font-serif text-xl text-forest-800">{event.title}</h3>
      </div>

      <div className="space-y-2 text-sm text-forest-600/80">
        <p className="inline-flex items-center gap-2">
          <Calendar className="h-4 w-4 text-moss-500" />
          {date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
        <p className="inline-flex items-center gap-2">
          <Clock className="h-4 w-4 text-moss-500" />
          {event.startTime}&ndash;{event.endTime}
        </p>
        <p className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4 text-moss-500" />
          {event.venue}, {event.neighborhood}
        </p>
      </div>

      <div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-200">
          <div
            className="h-full rounded-full bg-moss-500"
            style={{ width: `${fillPct}%` }}
          />
        </div>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-forest-600/70">
          <Users className="h-3.5 w-3.5" />
          {spotsLeft > 0
            ? `${spotsLeft} spots left of ${event.capacity}`
            : "Fully booked"}
        </p>
      </div>

      <Button
        size="sm"
        variant={spotsLeft > 0 ? "primary" : "outline"}
        disabled={spotsLeft <= 0}
        onClick={() => onSelect?.(event.id)}
        className="mt-auto w-full"
      >
        {spotsLeft > 0 ? "Register for this date" : "Join the waitlist"}
      </Button>
    </div>
  );
}
