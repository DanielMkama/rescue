import { cn } from "@/lib/utils/cn";

const tones = {
  moss: "bg-moss-50 text-moss-700 border-moss-200",
  forest: "bg-forest-50 text-forest-700 border-forest-200",
  clay: "bg-clay/10 text-clay border-clay/30",
  gold: "bg-gold/10 text-gold border-gold/30",
  neutral: "bg-cream-200 text-forest-700 border-border-subtle",
};

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
