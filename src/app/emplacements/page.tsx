import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import {
  BUSINESS,
  SCHEDULE_REFERENCE,
  SITE_URL,
  TOUR_EVENING_SPOTS,
} from "@/lib/business";

export const metadata: Metadata = {
  title: "Emplacements & Horaires",
  description:
    "Horaires et étapes du foodtruck Le Camion Jaune : Plage de Géraudot, Lesmont (halle) et tournée des villages en périphérie de Troyes.",
  alternates: { canonical: `${SITE_URL}/emplacements` },
};

export default function EmplacementsPage() {
  return (
    <div className="bg-cream">
      {/* Bloc 1 : Horaires de référence fiche Google */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mustard-dark">
            Horaires & Point de référence
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold text-charcoal">
            Où retrouver Le Camion Jaune ?
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-ink">
            Adresse de référence (fiche Google / PagesJaunes) : <strong>{BUSINESS.address}</strong>. Pour confirmer l’emplacement exact du midi ou du soir avant de vous déplacer, un appel rapide suffit.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-hairline bg-sand/60 p-6 md:col-span-7">
              <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                <Clock className="h-4 w-4 text-mustard-dark" />
                <span>Horaires de service (fiche Google)</span>
              </div>
              <dl className="mt-4 divide-y divide-hairline">
                {SCHEDULE_REFERENCE.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <dt className="font-medium text-charcoal">{row.day}</dt>
                    <dd
                      className={
                        row.hours === "Fermé"
                          ? "text-muted"
                          : "font-semibold text-charcoal"
                      }
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-charcoal p-6 text-cream md:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mustard">
                  Accès direct
                </p>
                <p className="font-display mt-2 text-2xl font-semibold">
                  {BUSINESS.address}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">
                  Siège social (SAS MSV TRUCK) : {BUSINESS.legal.headquarters}.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-mustard px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-mustard-dark hover:text-cream"
                >
                  <MapPin className="h-4 w-4" />
                  Ouvrir dans Google Maps
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
                >
                  <Phone className="h-4 w-4" />
                  Appeler · {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Tournée du soir vérifiée */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            Tournée du soir dans l’Aube
          </h2>
          <span className="text-xs text-muted">
            Source : site officiel & Office de Tourisme · alternances [À VÉRIFIER]
          </span>
        </div>

        <div className="mt-6 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-sand/40">
          {TOUR_EVENING_SPOTS.map((spot) => (
            <div
              key={spot.day}
              className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mustard-dark">
                  {spot.day}
                </p>
                <p className="font-display text-lg font-semibold text-charcoal">
                  {spot.location}
                </p>
                <p className="text-sm text-slate-ink">{spot.note}</p>
              </div>
              <a
                href={spot.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-charcoal/25 bg-cream px-3.5 py-1.5 text-xs font-semibold text-charcoal hover:bg-charcoal hover:text-cream"
              >
                <MapPin className="h-3.5 w-3.5" />
                Google Maps
              </a>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted">
          Note : Les emplacements exacts du jeudi et vendredi midi ainsi que le calendrier d’alternance (lundi et jeudi soir) sont <strong>[À VÉRIFIER]</strong> directement avec l’équipe avant publication définitive.
        </p>
      </section>
    </div>
  );
}
