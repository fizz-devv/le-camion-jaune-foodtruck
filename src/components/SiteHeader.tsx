"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Pizza } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/carte", label: "La Carte" },
  { href: "/emplacements", label: "Emplacements" },
  { href: "/a-propos", label: "À propos" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-charcoal"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mustard text-charcoal transition-colors group-hover:bg-mustard-dark group-hover:text-cream">
            <Pizza className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-lg font-semibold tracking-tight">
              {BUSINESS.shortName}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">
              Pizzas italiennes · Aube
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-charcoal text-cream"
                    : "text-slate-ink hover:bg-sand hover:text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={BUSINESS.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-mustard px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-dark hover:text-cream sm:inline-flex"
        >
          <Phone className="h-4 w-4" strokeWidth={2} />
          <span>{BUSINESS.phone}</span>
        </a>
      </div>

      {/* Navigation mobile compacte */}
      <nav
        aria-label="Navigation mobile"
        className="flex items-center gap-1 overflow-x-auto border-t border-hairline/70 px-4 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "bg-charcoal text-cream"
                  : "text-slate-ink hover:bg-sand"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
