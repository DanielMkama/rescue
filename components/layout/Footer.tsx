import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CrowdCanvas } from "@/components/ui/crowd-canvas";

const CROWD_SPRITE_URL =
  "https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png";

const columns = [
  {
    heading: "Platform",
    links: [
      { href: "/projects", label: "Explore Projects" },
      { href: "/offers", label: "Explore Offers" },
      { href: "/projects/new", label: "Submit a Project" },
      { href: "/offers/new", label: "Offer Help" },
    ],
  },
  {
    heading: "Community",
    links: [
      { href: "/rescue-day", label: "Rescue Day" },
      { href: "/community", label: "Community Stories" },
      { href: "/about", label: "About" },
    ],
  },
  {
    heading: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/signup", label: "Sign up" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-forest-800 text-cream-100">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-100 text-forest-800">
              <HeartHandshake className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
            <span className="font-serif text-lg">The Unfinished Project Rescue</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-100/70">
            Every unfinished project has a missing piece. We help people find
            each other, not buy and sell from each other.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.heading}>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cream-100/50">
              {column.heading}
            </h3>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-100/80 transition-colors hover:text-cream-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div
        aria-hidden="true"
        className="relative h-36 w-full overflow-hidden border-t border-cream-100/10 sm:h-48"
      >
        <CrowdCanvas
          src={CROWD_SPRITE_URL}
          rows={15}
          cols={7}
          scale={0.4}
          density={26}
          className="absolute bottom-0 h-full w-full opacity-90"
        />
      </div>

      <Container className="flex flex-col gap-4 border-t border-cream-100/10 py-6 text-xs text-cream-100/50 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} The Unfinished Project Rescue. Made by people who didn&apos;t finish things alone.</p>
        <div className="flex gap-6">
          <Link href="/about" className="hover:text-cream-100/80">
            Our principles
          </Link>
          <Link href="/community" className="hover:text-cream-100/80">
            Safety
          </Link>
        </div>
      </Container>
    </footer>
  );
}
