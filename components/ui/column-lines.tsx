import { cn } from "@/lib/utils/cn";

interface ColumnLinesProps {
  /** Spacing between vertical lines, in px. */
  columnWidth?: number;
  columnCount?: number;
  /** Radial mask stops, as a percent of the container's diagonal. */
  radialFadeStart?: number;
  radialFadeEnd?: number;
  lineColor?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * A field of evenly-spaced vertical lines, faded out radially from the
 * center so they recede behind foreground content instead of competing
 * with it. Pure CSS (repeating-linear-gradient + mask-image), no canvas.
 */
export function ColumnLines({
  columnWidth = 80,
  columnCount = 14,
  radialFadeStart = 30,
  radialFadeEnd = 70,
  lineColor = "rgba(247, 246, 240, 0.14)",
  className,
  children,
}: ColumnLinesProps) {
  const totalWidth = columnWidth * columnCount;

  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${lineColor} 0, ${lineColor} 1px, transparent 1px, transparent ${columnWidth}px)`,
          backgroundSize: `${totalWidth}px 100%`,
          backgroundPosition: "center",
          maskImage: `radial-gradient(ellipse at center, transparent ${radialFadeStart}%, black ${radialFadeEnd}%)`,
          WebkitMaskImage: `radial-gradient(ellipse at center, transparent ${radialFadeStart}%, black ${radialFadeEnd}%)`,
        }}
      />
      {children}
    </div>
  );
}
