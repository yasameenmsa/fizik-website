"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { BRANCHES, type Branch } from "@/lib/data";
import { cn } from "@/lib/utils";

const ACCENT: Record<
  Branch["key"],
  { badge: "clinic" | "academy" | "community"; ring: string; halo: string }
> = {
  clinic: { badge: "clinic", ring: "border-clinic", halo: "bg-clinic/25" },
  academy: { badge: "academy", ring: "border-academy", halo: "bg-academy/35" },
  community: { badge: "community", ring: "border-community", halo: "bg-community/35" },
};

/**
 * Coming-soon pages: one quiet brand element — the supplied triskelion seal
 * ringed in the branch colour over a soft halo of that same colour, so the
 * branch identity is felt even before the branch opens. Static by design.
 */
export function ComingSoon({ branchKey }: { branchKey: Branch["key"] }) {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const branch = BRANCHES.find((b) => b.key === branchKey) ?? BRANCHES[1];
  const accent = ACCENT[branch.key];

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-14 text-center sm:px-6">
      <div className="relative">
        <div
          aria-hidden
          className={cn("absolute -inset-5 rounded-full blur-2xl", accent.halo)}
        />
        <div
          className={cn(
            "relative grid size-32 place-items-center overflow-hidden rounded-full border-4 bg-white shadow-[0_24px_48px_-22px_rgba(43,37,34,0.5)] sm:size-36",
            accent.ring,
          )}
        >
          <Image
            src="/branding/icon.png"
            alt=""
            width={200}
            height={200}
            className="size-full rounded-full object-cover"
          />
        </div>
      </div>

      <Badge variant={accent.badge} className="mt-7">{t("branches.comingSoon")}</Badge>
      <h1 className="fizik-display mt-3 text-5xl">{branch.name[lang]}</h1>
      <p className="mt-2 font-semibold tracking-wide text-ink/75" dir="ltr">{branch.tagline[lang]}</p>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{t("comingSoon.text")}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/book"
          className="inline-flex min-h-12 items-center rounded-full bg-clinic-strong px-7 font-bold text-white hover:bg-clinic-strong/90"
        >
          {t("nav.bookCta")}
        </Link>
        <Link
          href="/clinic"
          className="inline-flex min-h-12 items-center rounded-full border-2 border-ink/15 bg-white/60 px-7 font-bold hover:border-clinic hover:text-clinic-strong"
        >
          {t("common.viewClinic")}
        </Link>
      </div>
    </div>
  );
}
