import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-charcoal px-3 py-2.5 text-cream md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-col items-center justify-center gap-1 rounded-lg bg-mustard py-2 text-[11px] font-semibold text-charcoal active:bg-mustard-dark active:text-cream"
        >
          <Phone className="h-4 w-4" strokeWidth={2.2} />
          <span>Commander</span>
        </a>
        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-cream/20 py-2 text-[11px] font-medium text-cream active:bg-cream/10"
        >
          <MapPin className="h-4 w-4 text-mustard" strokeWidth={2} />
          <span>Itinéraire</span>
        </a>
        <Link
          href="/emplacements"
          className="flex flex-col items-center justify-center gap-1 rounded-lg border border-cream/20 py-2 text-[11px] font-medium text-cream active:bg-cream/10"
        >
          <Clock className="h-4 w-4 text-mustard" strokeWidth={2} />
          <span>Horaires</span>
        </Link>
      </div>
    </div>
  );
}
