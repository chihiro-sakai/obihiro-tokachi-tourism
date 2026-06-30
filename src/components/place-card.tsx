import { MapPin } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { PlaceCard as PlaceCardType } from "@/lib/site-data";
import { copy } from "@/lib/site-data";
import { MediaImage } from "./media-image";

type PlaceCardProps = {
  item: PlaceCardType;
  locale: Locale;
};

export function PlaceCard({ item, locale }: PlaceCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-stone-900">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <MediaImage
          src={item.image}
          alt={item.title[locale]}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold text-stone-950 dark:text-white">
          {item.title[locale]}
        </h3>
        <p className="mt-3 min-h-20 text-base leading-7 text-stone-600 dark:text-stone-300">
          {item.description[locale]}
        </p>
        <a
          href={item.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-stone-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-800 dark:bg-white dark:text-stone-950 dark:hover:bg-emerald-100"
        >
          <MapPin size={18} />
          {copy.labels.map[locale]}
        </a>
      </div>
    </article>
  );
}
