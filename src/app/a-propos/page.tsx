import type { Metadata } from "next";
import { Instagram, Mail, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS, SITE_URL, VERIFIED_REVIEWS } from "@/lib/business";

export const metadata: Metadata = {
  title: "À propos & Contact",
  description:
    "L'histoire d'Émilie et Stéphane Vinson derrière Le Camion Jaune (SAS MSV TRUCK), avis clients et coordonnées directes.",
  alternates: { canonical: `${SITE_URL}/a-propos` },
};

export default function AProposPage() {
  return (
    <div className="bg-cream">
      {/* Bloc 1 : L'équipe */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mustard-dark">
            Notre histoire
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold text-charcoal">
            Émilie & Stéphane Vinson
          </h1>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-hairline bg-sand/60 p-6">
              <h2 className="font-display text-xl font-semibold text-charcoal">
                Émilie
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                Autodidacte devenue cheffe de cuisine en restauration traditionnelle, street food et traiteur, et membre du jury de la Coupe de France de burger en 2018. Elle pilote les recettes maison et les prestations traiteur du camion.
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-sand/60 p-6">
              <h2 className="font-display text-xl font-semibold text-charcoal">
                Stéphane
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                Originaire de l’Aube, il découvre le métier dès 1986 dans le premier camion à pizza de la région tenu par sa sœur (« Pizza Cathy » / « Le camion jaune »), avant de perfectionner son savoir-faire italien à Paris puis de revenir dans l’Aube.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Avis vérifiés */}
      <section className="border-b border-hairline bg-sand/40">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Ce que disent les clients
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mustard px-3 py-1 text-xs font-semibold text-charcoal">
              <Star className="h-3.5 w-3.5 fill-charcoal" />
              {BUSINESS.rating.value}/5 ({BUSINESS.rating.count} avis Google)
            </span>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review, idx) => (
              <blockquote
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-cream p-5 text-sm leading-relaxed text-slate-ink"
              >
                <p>« {review.quote} »</p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  {review.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 : Contact & Mentions */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-hairline bg-charcoal p-6 text-cream">
            <h2 className="font-display text-2xl font-semibold">
              Nous contacter
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-mustard" />
                <a href={BUSINESS.phoneHref} className="hover:underline">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-mustard" />
                <a href={BUSINESS.emailHref} className="hover:underline">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-mustard" />
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-mustard" />
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {BUSINESS.address}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-hairline bg-sand/60 p-6 text-sm text-slate-ink">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Mentions légales
            </h2>
            <dl className="mt-4 space-y-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Société
                </dt>
                <dd className="text-charcoal">{BUSINESS.legal.company}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Immatriculation
                </dt>
                <dd className="text-charcoal">
                  {BUSINESS.legal.rcs} · SIRET {BUSINESS.legal.siret}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Siège social
                </dt>
                <dd className="text-charcoal">{BUSINESS.legal.headquarters}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Page Facebook
                </dt>
                <dd className="text-charcoal">[À VÉRIFIER]</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
