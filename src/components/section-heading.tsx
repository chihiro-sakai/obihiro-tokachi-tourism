import type { Locale } from "@/i18n/config";

type SectionHeadingProps = {
  id?: string;
  kicker: Record<Locale, string>;
  title: Record<Locale, string>;
  locale: Locale;
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  kicker,
  title,
  locale,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      id={id}
      className={`scroll-mt-24 ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="text-sm font-semibold uppercase text-emerald-700 dark:text-emerald-300">
        {kicker[locale]}
      </p>
      <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.16] text-stone-950 dark:text-stone-50 sm:text-4xl lg:text-5xl">
        {title[locale]}
      </h2>
    </div>
  );
}
