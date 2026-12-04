"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/projects", label: "Explore Projects" },
  { href: "/offers/new", label: "Offer Help" },
  { href: "/rescue-day", label: "Rescue Day" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-cream-100/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-cream-100">
            <HeartHandshake className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
          <span className="font-serif text-lg leading-none text-forest-800">
            The Unfinished
            <br />
            <span className="text-sm tracking-wide text-moss-600">Project Rescue</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-forest-700 transition-colors hover:text-moss-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="text-sm font-medium text-forest-700 hover:text-moss-600"
          >
            Log in
          </Link>
          <ButtonLink href="/signup" size="sm">
            Sign up
          </ButtonLink>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-forest-800 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-t border-border-subtle bg-cream-100 transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <Container className="flex flex-col gap-4 py-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-forest-700"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-3 border-t border-border-subtle pt-4">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-forest-700"
            >
              Log in
            </Link>
            <ButtonLink href="/signup" size="sm" className="w-full justify-center">
              Sign up
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
