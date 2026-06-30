import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, Camera, ExternalLink, MapPin, Play, PlayCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { MediaImage } from "@/components/media-image";
import { PlaceCard } from "@/components/place-card";
import { SectionHeading } from "@/components/section-heading";
import { isLocale, locales, type Locale } from "@/i18n/config";
import {
  accessItems,
  copy,
  courses,
  gourmetItems,
  natureFeatures,
  spotItems,
} from "@/lib/site-data";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const lang = isLocale(locale) ? locale : "ja";

  return {
    title: {
      absolute:
        lang === "ja"
          ? "帯広・十勝観光ガイド | 一度訪れたくなる北海道の旅"
          : "Obihiro Tokachi Travel Guide | Hokkaido Tourism",
    },
    description:
      lang === "ja"
        ? "帯広・十勝のグルメ、自然、観光スポット、勝毎花火大会、モデルコース、アクセスを多言語で紹介する観光サイトです。"
        : "A multilingual travel guide to Obihiro and Tokachi, featuring food, nature, sightseeing, fireworks, routes, and access.",
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((item) => [item, `/${item}`])),
    },
    openGraph: {
      title: "Obihiro Tokachi Travel Guide",
      description: "Experience the beauty, food, nature, and seasonal events of Tokachi.",
      images: ["/images/hero-fireworks-new.png"],
      locale: lang,
      type: "website",
    },
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <TourismPage locale={locale} />;
}

function TourismPage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-stone-950 dark:bg-stone-950 dark:text-stone-50">
      <SiteHeader locale={locale} />
      <Hero locale={locale} />
      <KachimaiIntro locale={locale} />
      <GourmetSection locale={locale} />
      <NatureSection locale={locale} />
      <SpotsSection locale={locale} />
      <FireworksSection locale={locale} />
      <CoursesSection locale={locale} />
      <AccessSection locale={locale} />
      <SiteFooter locale={locale} />
    </main>
  );
}

function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <MediaImage
          src="/images/hero-fireworks-new.png"
          alt={copy.hero.title[locale]}
          priority
          sizes="100vw"
          className="scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/28 to-black/62" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/35 to-black/10" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-4xl animate-page-in text-white">
          <p className="text-sm font-semibold uppercase text-white/78 sm:text-base">
            {copy.hero.eyebrow[locale]}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] drop-shadow-2xl sm:text-6xl lg:text-7xl">
            {copy.hero.title[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90 drop-shadow-lg sm:text-xl">
            {copy.hero.lead[locale]}
          </p>
          <a
            href="#gourmet"
            className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-lg bg-white px-5 py-3 text-base font-semibold text-stone-950 transition hover:bg-emerald-50"
          >
            {copy.hero.cta[locale]}
            <ArrowDown size={19} />
          </a>
        </div>
        <a
          href="#gourmet"
          className="absolute bottom-7 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-lg border border-white/30 bg-white/10 text-white backdrop-blur-md"
          aria-label="Scroll"
        >
          <ArrowDown className="animate-bounce" size={22} />
        </a>
      </div>
    </section>
  );
}

function KachimaiIntro({ locale }: { locale: Locale }) {
  const intro = {
    ja: {
      kicker: "Kachimai Hanabi",
      title: "勝毎花火大会は、帯広の夏を代表する夜空の祭典。",
      body: "毎年8月13日に十勝川河川敷で開催される、北海道を代表する花火大会です。音楽・照明・花火が一体となる演出に加え、近年はドローンショーも登場。約2万発ともいわれる迫力、光が川辺を流れるナイアガラの滝、黄金色に染まるフィナーレまで、旅の目的にしたくなる一夜です。",
      highlights: [
        {
          label: "Scale",
          title: "約2万発の迫力",
          body: "夜空いっぱいに広がる大輪と、十勝川に映る光。音と振動まで記憶に残るスケール感です。",
          image: "/images/kachimai-20000.png",
        },
        {
          label: "Drone",
          title: "近年のドローン演出",
          body: "花火だけでなく、夜空に浮かぶ光のフォーメーションが現代的な驚きを添えます。",
          image: "/images/kachimai-drone.png",
        },
        {
          label: "Niagara",
          title: "名物・ナイアガラの滝",
          body: "金色の光が川辺を流れるように連なる、勝毎花火大会らしい華やかな見どころです。",
          image: "/images/kachimai-niagara.png",
        },
      ],
    },
    en: {
      kicker: "Kachimai Hanabi",
      title: "Kachimai Fireworks is Obihiro's signature summer night.",
      body: "Held along the Tokachi River on August 13 each year, it is one of Hokkaido's major fireworks events. Music, lighting, fireworks, recent drone productions, powerful large-scale launches, and the famous Niagara-style cascade create a night worth planning a trip around.",
      highlights: [
        { label: "Scale", title: "Around 20,000 fireworks", body: "A grand finale feeling that fills the sky and reflects across the Tokachi River.", image: "/images/kachimai-20000.png" },
        { label: "Drone", title: "Recent drone shows", body: "Modern light formations add a new kind of wonder above the riverside.", image: "/images/kachimai-drone.png" },
        { label: "Niagara", title: "Niagara-style cascade", body: "A golden curtain of light flows across the night, one of the event's iconic moments.", image: "/images/kachimai-niagara.png" },
      ],
    },
    "zh-CN": {
      kicker: "胜毎烟花",
      title: "胜毎烟花大会，是带广夏夜的代表性祭典。",
      body: "每年8月13日在十胜川河川敷举行。音乐、灯光与烟花交织，近年还加入无人机演出。约2万发的震撼规模、如瀑布般流动的尼亚加拉烟花，以及金色终章，构成值得专程前往的一夜。",
      highlights: [
        { label: "Scale", title: "约2万发的震撼", body: "烟花铺满夜空，光影映在十胜川上，气势令人难忘。", image: "/images/kachimai-20000.png" },
        { label: "Drone", title: "近年的无人机演出", body: "现代光影编队为传统烟花增添新的惊喜。", image: "/images/kachimai-drone.png" },
        { label: "Niagara", title: "名物尼亚加拉烟花", body: "金色光幕如瀑布般连绵流动，是大会极具代表性的场面。", image: "/images/kachimai-niagara.png" },
      ],
    },
    "zh-TW": {
      kicker: "勝毎煙火",
      title: "勝毎煙火大會，是帶廣夏夜的代表性祭典。",
      body: "每年8月13日在十勝川河川敷舉行。音樂、燈光與煙火交織，近年也加入無人機演出。約2萬發的震撼規模、如瀑布般流動的尼亞加拉煙火，以及金色終章，構成值得專程前往的一夜。",
      highlights: [
        { label: "Scale", title: "約2萬發的震撼", body: "煙火鋪滿夜空，光影映在十勝川上，氣勢令人難忘。", image: "/images/kachimai-20000.png" },
        { label: "Drone", title: "近年的無人機演出", body: "現代光影編隊為傳統煙火增添新的驚喜。", image: "/images/kachimai-drone.png" },
        { label: "Niagara", title: "名物尼亞加拉煙火", body: "金色光幕如瀑布般連綿流動，是大會極具代表性的場面。", image: "/images/kachimai-niagara.png" },
      ],
    },
    ko: {
      kicker: "가치마이 하나비",
      title: "가치마이 불꽃축제는 오비히로 여름밤의 대표 축제입니다.",
      body: "매년 8월 13일 도카치강 둔치에서 열리는 홋카이도의 대표적인 불꽃축제입니다. 음악, 조명, 불꽃이 어우러지는 연출에 더해 최근에는 드론 쇼도 더해졌습니다. 약 2만 발 규모의 박력, 강변을 흐르는 듯한 나이아가라 연출, 금빛 피날레까지 여행의 목적이 되는 밤입니다.",
      highlights: [
        { label: "Scale", title: "약 2만 발 규모", body: "밤하늘을 가득 채우는 불꽃과 도카치강에 비치는 빛이 압도적인 장면을 만듭니다.", image: "/images/kachimai-20000.png" },
        { label: "Drone", title: "최근 드론 연출", body: "현대적인 빛의 포메이션이 전통적인 불꽃에 새로운 놀라움을 더합니다.", image: "/images/kachimai-drone.png" },
        { label: "Niagara", title: "명물 나이아가라 연출", body: "금빛 커튼처럼 이어지는 빛의 폭포가 축제의 상징적인 순간을 만듭니다.", image: "/images/kachimai-niagara.png" },
      ],
    },
  }[locale];

  return (
    <section className="bg-white px-4 py-16 dark:bg-stone-900 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase text-amber-700 dark:text-amber-300">
              {intro.kicker}
            </p>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-[1.16] text-stone-950 dark:text-stone-50 sm:text-4xl lg:text-5xl">
              {intro.title}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600 dark:text-stone-300">
              {intro.body}
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {intro.highlights.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-lg border border-stone-200 bg-[#f8f7f2] shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-stone-950"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <MediaImage
                    src={item.image}
                    alt={item.title}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                  <p className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/86">
                    {item.label}
                  </p>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-2xl font-semibold leading-tight text-stone-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-stone-600 dark:text-stone-300">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function GourmetSection({ locale }: { locale: Locale }) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            id="gourmet"
            locale={locale}
            kicker={copy.sections.gourmet.kicker}
            title={copy.sections.gourmet.title}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gourmetItems.map((item) => (
            <Reveal key={item.id}>
              <PlaceCard item={item} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NatureSection({ locale }: { locale: Locale }) {
  return (
    <section className="bg-white px-4 py-20 dark:bg-stone-900 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            id="nature"
            locale={locale}
            kicker={copy.sections.nature.kicker}
            title={copy.sections.nature.title}
          />
        </Reveal>
        <div className="mt-12 grid gap-12 lg:gap-16">
          {natureFeatures.map((item, index) => (
            <Reveal key={item.id}>
              <article className="grid items-center gap-8 lg:grid-cols-2">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-stone-100 shadow-xl dark:bg-stone-800 ${
                    index % 2 ? "lg:order-2" : ""
                  }`}
                >
                  <MediaImage
                    src={item.image}
                    alt={item.title[locale]}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="max-w-xl">
                  <p className="text-sm font-semibold uppercase text-sky-700 dark:text-sky-300">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold leading-[1.18] text-stone-950 dark:text-white">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-stone-300">
                    {item.description[locale]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotsSection({ locale }: { locale: Locale }) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            id="spots"
            locale={locale}
            kicker={copy.sections.spots.kicker}
            title={copy.sections.spots.title}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {spotItems.map((item) => (
            <Reveal key={item.id}>
              <PlaceCard item={item} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FireworksSection({ locale }: { locale: Locale }) {
  return (
    <section className="bg-stone-950 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div id="fireworks" className="scroll-mt-24">
            <p className="text-sm font-semibold uppercase text-amber-300">
              {copy.sections.fireworks.kicker[locale]}
            </p>
            <h2 className="mt-3 max-w-4xl text-3xl font-semibold leading-[1.16] sm:text-4xl lg:text-5xl">
              {copy.sections.fireworks.title[locale]}
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/76">
              {copy.sections.fireworks.body[locale]}
            </p>
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-stone-800 shadow-2xl sm:aspect-[16/7]">
            <MediaImage
              src="/images/hero-fireworks-new.png"
              alt={copy.sections.fireworks.title[locale]}
              sizes="100vw"
            />
          </div>
        </Reveal>
        <Reveal className="mt-6">
          <div className="grid min-h-56 place-items-center rounded-lg border border-white/15 bg-white/6 p-6 text-center">
            <div>
              <Play className="mx-auto mb-4" size={34} />
              <p className="text-lg font-semibold">{copy.labels.video[locale]}</p>
              <p className="mt-2 text-sm text-white/60">YouTube / Vimeo iframe</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CoursesSection({ locale }: { locale: Locale }) {
  return (
    <section className="bg-white px-4 py-20 dark:bg-stone-900 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            id="courses"
            locale={locale}
            kicker={copy.sections.courses.kicker}
            title={copy.sections.courses.title}
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {courses.map((course) => (
            <Reveal key={course.id}>
              <article className="h-full rounded-lg border border-stone-200 bg-[#f8f7f2] p-6 dark:border-white/10 dark:bg-stone-950">
                <h3 className="text-2xl font-semibold">{course.title[locale]}</h3>
                <ol className="mt-6 space-y-4">
                  {course.steps[locale].map((step, index) => (
                    <li key={step} className="flex gap-4">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-700 text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <span className="pt-1 text-base leading-7 text-stone-600 dark:text-stone-300">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccessSection({ locale }: { locale: Locale }) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            id="access"
            locale={locale}
            kicker={copy.sections.access.kicker}
            title={copy.sections.access.title}
          />
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {accessItems.map((item) => (
              <Reveal key={item.from[locale]}>
                <article className="rounded-lg border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-stone-900">
                  <h3 className="flex items-center gap-2 text-xl font-semibold">
                    <MapPin size={20} className="text-emerald-700 dark:text-emerald-300" />
                    {item.from[locale]}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-stone-600 dark:text-stone-300">
                    {item.detail[locale]}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Obihiro%20Tokachi%20Hokkaido"
              target="_blank"
              rel="noreferrer"
              className="grid min-h-[360px] place-items-center rounded-lg border border-stone-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-stone-900"
            >
              <div>
                <MapPin className="mx-auto mb-4 text-emerald-700 dark:text-emerald-300" size={38} />
                <p className="text-xl font-semibold">{copy.labels.mapEmbed[locale]}</p>
                <span className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-stone-950 px-5 py-3 text-base font-semibold text-white transition dark:bg-white dark:text-stone-950">
                  <ExternalLink size={18} />
                  {copy.labels.map[locale]}
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-stone-200 bg-white px-4 py-10 dark:border-white/10 dark:bg-stone-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-600 dark:text-stone-300">
          Obihiro Tokachi Tourism
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <a className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 transition hover:bg-stone-100 dark:hover:bg-white/10" href="#">
            <Camera size={18} /> Instagram
          </a>
          <a className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 transition hover:bg-stone-100 dark:hover:bg-white/10" href="#">
            <PlayCircle size={18} /> YouTube
          </a>
          <a className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold transition hover:bg-stone-100 dark:hover:bg-white/10" href="#">
            X
          </a>
          <a className="inline-flex min-h-11 items-center rounded-lg px-3 transition hover:bg-stone-100 dark:hover:bg-white/10" href="#">
            {locale === "ja" ? "お問い合わせ" : "Contact"}
          </a>
          <a className="inline-flex min-h-11 items-center rounded-lg px-3 transition hover:bg-stone-100 dark:hover:bg-white/10" href="#">
            {locale === "ja" ? "プライバシーポリシー" : "Privacy"}
          </a>
        </div>
      </div>
    </footer>
  );
}
