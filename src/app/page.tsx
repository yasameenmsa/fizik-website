"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Bone,
  Brain,
  ClipboardList,
  Ear,
  Flower2,
  Hand,
  HeartHandshake,
  ScanFace,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { JourneyTimeline } from "@/components/decor/JourneyTimeline";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { TurnWheel } from "@/components/home/TurnWheel";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { BRANCHES, CONDITIONS, type Branch } from "@/lib/data";

const CONDITION_ICONS: Record<string, LucideIcon> = {
  "head-neck": Brain,
  spine: Bone,
  joints: Hand,
  "tmj-jaw": ScanFace,
  "dizziness-balance": Ear,
  "pelvic-health": Flower2,
  "psychological-support": HeartHandshake,
  other: ClipboardList,
};

const BRANCH_BADGE: Record<Branch["key"], "clinic" | "academy" | "community"> = {
  clinic: "clinic",
  academy: "academy",
  community: "community",
};

/** Tint flooded through the hero when "The Turn" selects a branch. */
const BRANCH_TINT: Record<Branch["key"], string> = {
  clinic: "#C66231",
  academy: "#85A2A6",
  community: "#88917C",
};

export default function HomePage() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const [turn, setTurn] = useState<Branch["key"] | null>(null);

  const journeySteps = [
    { title: t("journey.step1Title"), text: t("journey.step1Text") },
    { title: t("journey.step2Title"), text: t("journey.step2Text") },
    { title: t("journey.step3Title"), text: t("journey.step3Text") },
  ];

  return (
    <>
      {/* Hero — the one memorable element of this page: "The Turn" */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -top-24 start-[-6rem] size-80 rounded-full bg-buff/50 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 end-[-4rem] size-96 rounded-full bg-clinic/20 blur-3xl" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none"
          style={{
            opacity: turn ? 1 : 0,
            background: turn
              ? `radial-gradient(55% 75% at ${lang === "ar" ? "30%" : "70%"} 45%, ${BRANCH_TINT[turn]}66, transparent 72%)`
              : undefined,
          }}
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-14">
          <div>
            <Badge variant="clinic" className="mb-5">
              {t("hero.eyebrow")}
            </Badge>
            <h1 className="fizik-display text-5xl leading-[1.15] text-ink sm:text-6xl lg:text-7xl">
              {t("hero.question")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{t("hero.intro")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-clinic-strong px-8 py-3 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgba(158,66,24,0.7)] transition-colors hover:bg-clinic-strong/90"
              >
                {t("nav.bookCta")}
              </Link>
              <Link
                href="/clinic"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink/15 bg-white/60 px-8 py-3 text-base font-bold text-ink transition-colors hover:border-clinic hover:text-clinic-strong"
              >
                {t("common.viewClinic")}
              </Link>
            </div>
          </div>
          <TurnWheel active={turn} onActiveChange={setTurn} />
        </div>
      </section>

      {/* Problems — problem-first entry stays a plain, clear grid */}
      <section className="relative">
        <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-6 sm:px-6">
          <h2 className="fizik-display text-center text-3xl text-ink sm:text-4xl">
            {t("hero.problemsTitle")}
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CONDITIONS.map((condition) => {
              const Icon = CONDITION_ICONS[condition.slug] ?? Sparkles;
              const href = condition.bookingOnly ? "/book?problem=other" : `/clinic/${condition.slug}`;
              return (
                <li key={condition.slug}>
                  <Link
                    href={href}
                    className="group flex h-full min-h-36 flex-col rounded-[1.75rem] border border-ink/10 bg-white/70 p-5 shadow-[0_14px_30px_-20px_rgba(43,37,34,0.45)] transition-all hover:-translate-y-1 hover:border-clinic/50 hover:bg-white"
                  >
                    <span className="mb-3 grid size-12 place-items-center rounded-full bg-clinic/15 text-clinic-strong transition-colors group-hover:bg-clinic-strong/90 group-hover:text-white">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className="fizik-display text-xl leading-snug text-ink">
                      {condition.title[lang]}
                    </span>
                    <span className="mt-auto pt-3 text-clinic-strong">
                      <ArrowUpRight className="size-5 rtl:-scale-x-100" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <WaveDivider className="mt-10 text-white/50" />

      {/* Branches — quiet supporting cards; the hero carries the memory */}
      <section className="bg-white/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="fizik-display text-center text-3xl sm:text-4xl">{t("branches.title")}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BRANCHES.map((branch) => {
              const textKey =
                branch.key === "clinic"
                  ? "branches.clinicText"
                  : branch.key === "academy"
                    ? "branches.academyText"
                    : "branches.communityText";
              return (
                <article
                  key={branch.key}
                  className="flex flex-col rounded-3xl border border-ink/10 bg-white/75 p-6 shadow-[0_18px_40px_-28px_rgba(43,37,34,0.45)]"
                >
                  <Badge variant={BRANCH_BADGE[branch.key]} className="w-fit">
                    {branch.live ? t("branches.liveNow") : t("branches.comingSoon")}
                  </Badge>
                  <h3 className="fizik-display mt-4 text-3xl">{branch.name[lang]}</h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-ink/75" dir="ltr">
                    {branch.tagline[lang]}
                  </p>
                  <p className="mt-3 flex-1 leading-relaxed text-ink/75">{t(textKey)}</p>
                  <Link
                    href={branch.href}
                    className="mt-5 inline-flex min-h-11 w-fit items-center rounded-full font-bold text-clinic-strong underline-offset-4 hover:underline"
                  >
                    {branch.live ? t("common.viewClinic") : t("branches.comingSoon")}
                    <ArrowUpRight className="ms-1 size-4 rtl:-scale-x-100" aria-hidden />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="fizik-display text-3xl sm:text-4xl">{t("journey.title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">{t("journey.subtitle")}</p>
        </div>
        <JourneyTimeline steps={journeySteps} />
        <div className="mt-12 text-center">
          <Link
            href="/book"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-clinic-strong px-8 py-3 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgba(158,66,24,0.7)] transition-colors hover:bg-clinic-strong/90"
          >
            {t("journey.cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
