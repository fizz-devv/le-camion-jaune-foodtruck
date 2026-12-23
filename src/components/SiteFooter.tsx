import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-charcoal pb-24 text-cream/85 md:pb-10">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-cream">
            {BUSINESS.shortName}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-cream/70">
            {BUSINESS.tagline}. Pizzas artisanales à la carte ({BUSINESS.priceRange})
            préparées avec des produits italiens et locaux aubois.
          </p>
          <p className="mt-3 text-xs text-cream/55">
            {BUSINESS.legal.company} · {BUSINESS.legal.rcs}
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard">
            Contact & Accès
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mustard" />
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream hover:underline"
            >
              {BUSINESS.address}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-mustard" />
            <a href={BUSINESS.phoneHref} className="hover:text-cream hover:underline">
              {BUSINESS.phone}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-mustard" />
            <a href={BUSINESS.emailHref} className="hover:text-cream hover:underline">
              {BUSINESS.email}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Instagram className="h-4 w-4 shrink-0 text-mustard" />
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream hover:underline"
            >
              {BUSINESS.instagramHandle}
            </a>
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard">
            Navigation
          </p>
          <ul className="space-y-1.5 text-cream/75">
            <li>
              <Link href="/" className="hover:text-cream">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/carte" className="hover:text-cream">
                La Carte & Produits
              </Link>
            </li>
            <li>
              <Link href="/emplacements" className="hover:text-cream">
                Emplacements & Horaires
              </Link>
            </li>
            <li>
              <Link href="/a-propos" className="hover:text-cream">
                À propos & Mentions
              </Link>
            </li>
          </ul>
          <p className="pt-2 text-xs text-cream/50">
            Maquette de démonstration · Siège social : {BUSINESS.legal.headquarters}
          </p>
        </div>
      </div>
    </footer>
  );
}
