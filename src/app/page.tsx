import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export default function HomePage() {
  return (
    <div className="bg-cream">
      {/* Bloc 1 : Hero éditorial */}
      <section className="border-b border-hairline">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-16">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-sand px-3 py-1 text-xs font-medium text-charcoal">
              <Star className="h-3.5 w-3.5 fill-mustard text-mustard" />
              <span>
                {BUSINESS.rating.value}/5 sur {BUSINESS.rating.source} ({BUSINESS.rating.count} avis)
              </span>
            </div>

            <h1 className="font-display mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-charcoal sm:text-5xl">
              Pizzas italiennes minute, entre lac et villages de l’Aube.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-ink">
              {BUSINESS.tagline}. Des pizzas préparées à la commande ({BUSINESS.priceRange} à la carte) avec des produits d’Italie et de producteurs locaux aubois.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-mustard px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-dark hover:text-cream"
              >
                <Phone className="h-4 w-4" />
                Commander · {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
              >
                <MapPin className="h-4 w-4" />
                Itinéraire Google Maps
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-sand">
              <Image
                src="/images/hero-truck.jpg"
                alt="Foodtruck jaune de pizzas italiennes au bord d'un lac en fin de journée (visuel d'illustration)"
                width={1280}
                height={720}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2 text-right text-[11px] text-muted">
              Visuel d’illustration · Plage de Géraudot & tournée dans l’Aube
            </p>
          </div>
        </div>
      </section>

      {/* Bloc 2 : 3 repères essentiels */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-hairline bg-sand/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard-dark">
              À la carte
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-charcoal">
              {BUSINESS.priceRange}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink">
              Pizzas réalisées minute, desserts maison, boissons italiennes et bières locales.
            </p>
            <Link
              href="/carte"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal underline-offset-4 hover:underline"
            >
              Découvrir la carte <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-hairline bg-sand/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard-dark">
              Origines
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-charcoal">
              Italie & Aube
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink">
              Charcuterie tranchée finement du jour, mozzarella fior di latte, Chaource de Vaudes et produits fermiers locaux.
            </p>
            <Link
              href="/carte#produits"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal underline-offset-4 hover:underline"
            >
              Voir les producteurs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-hairline bg-sand/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard-dark">
              Où nous trouver
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-charcoal">
              Lun – Ven
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink">
              Plage de Géraudot (fiche Google) et tournée des villages : vendredi soir à côté de la halle de Lesmont.
            </p>
            <Link
              href="/emplacements"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal underline-offset-4 hover:underline"
            >
              Horaires & étapes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bloc 3 : Bandeau de commande sobre */}
      <section className="border-t border-hairline bg-sand">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Une pizza chaude ce soir ?
            </h2>
            <p className="mt-1 text-sm text-slate-ink">
              Appelez directement le camion pour commander ou vérifier l’emplacement du jour.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-mustard hover:text-charcoal"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS.phone}
          </a>
        </div>
      </section>
    </div>
  );
}
