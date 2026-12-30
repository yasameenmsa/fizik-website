"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", key: "nav.home" },
  { href: "/clinic", key: "nav.clinic" },
  { href: "/academy", key: "nav.academy" },
  { href: "/community", key: "nav.community" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
] as const;

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const { t } = useTranslation();
  const isAr = lang === "ar";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isAr}
      aria-label={t("common.language")}
      onClick={() => setLang(isAr ? "en" : "ar")}
      className="relative h-11 w-[4.75rem] shrink-0 cursor-pointer rounded-full border border-ink/15 bg-white/70 shadow-inner transition-colors hover:border-clinic"
    >
      <span className="absolute inset-y-0 start-3 flex items-center text-[11px] font-bold text-ink/50">
        EN
      </span>
      <span className="absolute inset-y-0 end-3 flex items-center text-[11px] font-bold text-ink/50">
        ع
      </span>
      <span
        className="absolute top-1 grid size-9 place-items-center rounded-full bg-clinic-strong text-xs font-bold text-white shadow transition-all duration-300"
        style={{ insetInlineStart: isAr ? 4 : "calc(100% - 2.25rem - 4px)" }}
      >
        {isAr ? "ع" : "EN"}
      </span>
    </button>
  );
}

export function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-almond/85 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Fizik">
          <Image
            src="/branding/logo.png"
            alt="Fizik logo"
            width={96}
            height={96}
            className="size-11 rounded-xl bg-white object-contain p-0.5 shadow-sm"
            priority
          />
          <span className="fizik-display hidden text-2xl leading-none tracking-[0.18em] text-clinic-strong min-[420px]:block">
            FIZIK
          </span>
        </Link>

        <nav aria-label="Primary" className="ms-4 hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold text-ink/75 transition-colors hover:bg-white/70 hover:text-clinic-strong"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2.5">
          <Link
            href="/book"
            className="hidden min-h-11 items-center justify-center rounded-full bg-clinic-strong px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(158,66,24,0.65)] transition-colors hover:bg-clinic-strong/90 md:inline-flex"
          >
            {t("nav.bookCta")}
          </Link>
          <LanguageToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/70 lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-ink/10 bg-almond/95 transition-all duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-semibold text-ink/85 hover:bg-white/70"
            >
              {t(link.key)}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-full bg-clinic-strong px-4 py-3 text-center font-bold text-white"
          >
            {t("nav.bookCta")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
