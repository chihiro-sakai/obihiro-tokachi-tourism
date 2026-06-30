"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { localeLabels, locales, type Locale } from "@/i18n/config";
import { copy } from "@/lib/site-data";

type HeaderProps = {
  locale: Locale;
};

const navItems = [
  ["gourmet", "gourmet"],
  ["nature", "nature"],
  ["spots", "spots"],
  ["fireworks", "fireworks"],
  ["courses", "courses"],
  ["access", "access"],
] as const;

export function SiteHeader({ locale }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    const stored = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, [locale]);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-stone-950/35 text-white backdrop-blur-xl dark:border-white/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-white/25 bg-white/12 text-sm font-semibold">
            十
          </span>
          <span className="min-w-0 text-base font-semibold">
            Obihiro Tokachi
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map(([id, key]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg px-3 py-2 text-sm text-white/82 transition hover:bg-white/12 hover:text-white"
            >
              {copy.nav[key][locale]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-11 place-items-center rounded-lg border border-white/20 bg-white/10 transition hover:bg-white/18"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((value) => !value)}
              className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-medium whitespace-nowrap transition hover:bg-white/18"
              aria-expanded={langOpen}
            >
              {localeLabels[locale]}
              <ChevronDown size={16} />
            </button>
            {langOpen ? (
              <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-lg border border-stone-200 bg-white text-stone-900 shadow-2xl dark:border-white/10 dark:bg-stone-900 dark:text-stone-50">
                {locales.map((item) => (
                  <Link
                    key={item}
                    href={`/${item}`}
                    onClick={() => setLangOpen(false)}
                    className="block px-4 py-3 text-sm transition hover:bg-stone-100 dark:hover:bg-white/10"
                  >
                    {localeLabels[item]}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-lg border border-white/20 bg-white/10 transition hover:bg-white/18 lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-white/15 bg-stone-950/92 px-4 py-4 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile">
            {navItems.map(([id, key]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-4 text-base font-medium text-white/88 transition hover:bg-white/10"
              >
                {copy.nav[key][locale]}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
