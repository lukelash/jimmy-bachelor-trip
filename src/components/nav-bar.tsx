"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/itinerary", label: "Itinerary" },
  { href: "/lodging", label: "Lodging" },
];

export function NavBar() {
  const path = usePathname();
  // The quiz has no nav bar
  if (path.startsWith("/questions")) return null;

  return (
    <nav className="flex h-14 shrink-0 items-center gap-6 border-b px-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={path.startsWith(href) ? "page" : undefined}
          className={cn("font-semibold", path.startsWith(href) ? "text-amber-400" : "text-muted-foreground hover:text-foreground")}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
