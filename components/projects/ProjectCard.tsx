import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";

const statusLabels: Record<Project["status"], string> = {
  "seeking-help": "Seeking help",
  "in-progress": "In progress",
  finished: "Finished",
  paused: "Paused",
};

const statusTones: Record<Project["status"], "moss" | "gold" | "forest" | "neutral" | "clay"> = {
  "seeking-help": "clay",
  "in-progress": "gold",
  finished: "moss",
  paused: "neutral",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-soft transition-shadow hover:shadow-card"
    >
      <div className="relative h-48 w-full overflow-hidden bg-cream-200">
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute left-3 top-3">
          <Badge tone={statusTones[project.status]}>{statusLabels[project.status]}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-moss-600">
          {project.category}
        </p>
        <h3 className="font-serif text-lg leading-snug text-forest-800">
          {project.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-forest-600/80">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-subtle pt-4 text-xs text-forest-600/70">
          <span>{project.creator.name}</span>
          {project.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {project.location}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.missingResources.slice(0, 2).map((resource) => (
            <Badge key={resource} tone="neutral" className="text-[11px]">
              Needs: {resource}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
