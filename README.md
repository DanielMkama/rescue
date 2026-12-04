# The Unfinished Project Rescue

> Every unfinished project has a missing piece.

A community platform that connects people with unfinished projects to people
willing to contribute time, skills, knowledge, tools, materials, workspace or
connections &mdash; with no buying or selling involved. Built with Next.js
(App Router), TypeScript, Tailwind CSS and Supabase.

## Quick start in VS Code

1. Open this folder in VS Code (`File > Open Folder...`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Copy `.env.example` to `.env.local` and fill in your Supabase
   project credentials. **If you skip this, the app runs in demo mode**
   automatically: you can browse every page with realistic sample data, but
   nothing you submit is actually saved.
   ```bash
   cp .env.example .env.local
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000).

## Project status: Stage 1 of 5

This repository is being built in stages (see the brief). **Stage 1 is
complete**: the design system, navigation, footer and full public landing
page. Later stages will add project/offer discovery and submission,
Supabase-backed auth and data, connections/messaging, Rescue Day
registration, and the admin dashboard.

### What's functional right now

- Fully responsive landing page (`/`) with hero, featured projects, how it
  works, Rescue Day intro, community section and final CTA.
- Shared design system: color tokens, typography (Inter + Fraunces),
  reusable `Button`, `Badge`, `Container`, `SectionHeading` components.
- Responsive navigation with mobile menu, and site footer.
- A reusable `ProjectCard` component rendering sample project data.

### What isn't wired up yet

- The nav/footer link to routes (`/projects`, `/offers`, `/rescue-day`,
  `/login`, `/dashboard`, etc.) that don't exist yet &mdash; those are built
  in later stages.
- No Supabase client, auth, or database integration yet (Stage 3).
- No forms for submitting projects or offers yet (Stage 2).

### Files to look at first

- [app/page.tsx](app/page.tsx) &mdash; the landing page composition.
- [components/home/](components/home/) &mdash; each landing page section.
- [app/globals.css](app/globals.css) &mdash; the Tailwind v4 design tokens
  (`@theme` block: colors, fonts, shadows).
- [lib/data/sample-data.ts](lib/data/sample-data.ts) &mdash; demo data used
  until Supabase is connected.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) (CSS-first `@theme` config)
- [Supabase](https://supabase.com) (auth, Postgres, storage) &mdash; Stage 3+
- [Lucide React](https://lucide.dev) icons
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) &mdash; Stage 2+

## Demo mode

Any page that reads or writes real data checks `lib/utils/demo-mode.ts`. When
Supabase credentials are absent, the app shows sample data and clearly labels
any submission as not actually saved, rather than silently pretending it
worked.
