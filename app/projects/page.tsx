"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { sampleProjects } from "@/lib/data/sample-data";
import { ContributionType, ProjectCategory, ProjectStatus } from "@/types";

const categories: ProjectCategory[] = Array.from(
  new Set(sampleProjects.map((p) => p.category))
).sort() as ProjectCategory[];

const locations = Array.from(
  new Set(sampleProjects.map((p) => p.location).filter(Boolean))
).sort() as string[];

const missingResources: ContributionType[] = Array.from(
  new Set(sampleProjects.flatMap((p) => p.missingResources))
).sort() as ContributionType[];

const statusLabels: Record<ProjectStatus, string> = {
  "seeking-help": "Seeking help",
  "in-progress": "In progress",
  finished: "Finished",
  paused: "Paused",
};

const statuses = Object.keys(statusLabels) as ProjectStatus[];

const selectClass =
  "w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [resource, setResource] = useState("");
  const [status, setStatus] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return sampleProjects.filter((project) => {
      if (category && project.category !== category) return false;
      if (location && project.location !== location) return false;
      if (status && project.status !== status) return false;
      if (resource && !project.missingResources.includes(resource as ContributionType))
        return false;
      if (
        query &&
        !`${project.title} ${project.description} ${project.category}`
          .toLowerCase()
          .includes(query)
      )
        return false;
      return true;
    });
  }, [search, category, location, resource, status]);

  const hasActiveFilters = Boolean(search || category || location || resource || status);

  return (
    <section className="bg-cream-100 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-moss-600">
              Explore
            </p>
            <h1 className="font-serif text-3xl leading-tight text-forest-800 sm:text-4xl">
              Projects waiting for their missing piece
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest-600/80 sm:text-base">
              Browse what people nearby are working on, and see where your
              skills, tools or time might fit.
            </p>
          </div>
          <ButtonLink href="/projects/new" className="shrink-0">
            Submit a project
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-3 rounded-2xl border border-border-subtle bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-600/50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className={`${selectClass} pl-9`}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={selectClass}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={selectClass}
          >
            <option value="">All locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <select
            value={resource}
            onChange={(e) => setResource(e.target.value)}
            className={selectClass}
          >
            <option value="">Any missing resource</option>
            {missingResources.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={selectClass}
          >
            <option value="">Any status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-forest-600/70">
            Showing {filtered.length} of {sampleProjects.length} projects
          </p>
          {hasActiveFilters && (
            <button
              onClick={() => {
                setSearch("");
                setCategory("");
                setLocation("");
                setResource("");
                setStatus("");
              }}
              className="text-sm font-medium text-moss-600 hover:text-moss-700"
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-border-subtle bg-white/50 p-12 text-center">
            <p className="text-sm font-medium text-forest-700">
              No projects match those filters yet.
            </p>
            <p className="mt-1 text-sm text-forest-600/70">
              Try widening your search, or be the first to post one like it.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
