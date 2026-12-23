import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import {
  BUSINESS,
  SITE_URL,
  VERIFIED_MENU_HIGHLIGHTS,
  VERIFIED_PRODUCTS,
} from "@/lib/business";

export const metadata: Metadata = {
  title: "La Carte & Produits",
  description:
    "Pizzas italiennes artisanales (10 € – 16 € à la carte), desserts maison, boissons locales et producteurs aubois partenaires du Camion Jaune.",
  alternates: { canonical: `${SITE_URL}/carte` },
};

export default function CartePage() {
  return (
    <div className="bg-cream">
      {/* Bloc 1 : En-tête + photo */}
      <section className="border-b border-hairline">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-14">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mustard-dark">
              À la carte · {BUSINESS.priceRange}
            </p>
            <h1 className="font-display mt-3 text-4xl leading-tight font-semibold text-charcoal">
              Des recettes de saison, préparées minute.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-ink">
              Chaque pizza associe produits venus d’Italie et ingrédients issus de producteurs locaux de l’Aube. La liste complète et les tarifs détaillés de la saison sont <strong>[À VÉRIFIER]</strong> auprès du camion.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-mustard px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-dark hover:text-cream"
            >
              <Phone className="h-4 w-4" />
              Commander au {BUSINESS.phone}
            </a>
          </div>
          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-sand">
              <Image
                src="/images/artisan-pizza.jpg"
                alt="Pizza artisanale italienne sur pelle en bois (visuel d'illustration)"
                width={1024}
                height={768}
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2 text-right text-[11px] text-muted">
              Visuel d’illustration
            </p>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Catégories de la carte */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {VERIFIED_MENU_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-sand/50 p-6"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-charcoal">
                    {item.title}
                  </h2>
                  <span className="rounded-full bg-charcoal px-3 py-0.5 text-xs font-medium text-cream">
                    {item.price}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-ink">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bloc 3 : Produits italiens & producteurs locaux */}
      <section id="produits" className="border-t border-hairline bg-sand/60">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-cream">
              <Image
                src="/images/local-ingredients.jpg"
                alt="Ingrédients frais italiens et locaux sur lin et bois (visuel d'illustration)"
                width={1024}
                height={768}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-6 md:col-span-7 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-charcoal">
                Produits d’Italie
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-ink">
                {VERIFIED_PRODUCTS.italiens.map((p) => (
                  <li key={p} className="border-b border-hairline/70 pb-1.5 last:border-0">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-charcoal">
                Producteurs de l’Aube
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-ink">
                {VERIFIED_PRODUCTS.locaux.map((p) => (
                  <li key={p} className="border-b border-hairline/70 pb-1.5 last:border-0">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
