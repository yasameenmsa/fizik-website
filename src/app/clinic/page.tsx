"use client";

import Link from "next/link";
import { ChevronDown, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ApproachLine } from "@/components/clinic/ApproachLine";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONDITIONS } from "@/lib/data";

const PRICE_KEYS = ["clinicPage.priceInitial", "clinicPage.priceFollowup", "clinicPage.priceProgram"];

export default function ClinicPage() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const services = CONDITIONS.filter((c) => !c.bookingOnly);
  const faqs = [
    { q: t("clinicPage.faq1Q"), a: t("clinicPage.faq1A") },
    { q: t("clinicPage.faq2Q"), a: t("clinicPage.faq2A") },
    { q: t("clinicPage.faq3Q"), a: t("clinicPage.faq3A") },
  ];
  const approachSteps = [
    { title: t("clinicPage.step1") },
    { title: t("clinicPage.step2") },
    { title: t("clinicPage.step3") },
  ];

  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10 sm:px-6">
        <Badge variant="clinic" className="mb-4">{t("nav.clinic")}</Badge>
        <h1 className="fizik-display text-5xl leading-tight sm:text-6xl">{t("clinicPage.title")}</h1>
        <p className="mt-3 max-w-2xl text-xl text-ink/75">{t("clinicPage.subtitle")}</p>
        <Link
          href="/book"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-clinic-strong px-8 py-3 font-bold text-white shadow-[0_14px_30px_-12px_rgba(158,66,24,0.7)] hover:bg-clinic-strong/90"
        >
          {t("nav.bookCta")}
        </Link>
      </section>

      {/* The one memorable element of this page: the approach line */}
      <section className="border-y border-ink/5 bg-white/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <h2 className="fizik-display text-3xl sm:text-4xl">{t("clinicPage.approachTitle")}</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink/75">{t("clinicPage.approachText")}</p>
          </div>
          <ApproachLine steps={approachSteps} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="fizik-display text-3xl">{t("clinicPage.servicesTitle")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/clinic/${s.slug}`} className="block h-full">
                <Card className="h-full transition-transform hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle>{s.title[lang]}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-ink/70">{s.blurb[lang]}</p>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="fizik-display mt-14 text-3xl">{t("clinicPage.teamTitle")}</h2>
        <p className="mt-2 text-ink/70">{t("clinicPage.teamNote")}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-clinic/15 text-clinic-strong">
                  <UserRound className="size-8" aria-hidden />
                </span>
                <span className="font-bold text-ink/75">[TEAM MEMBER NAME]</span>
                <span className="text-sm text-ink/75">[ROLE — CREDENTIALS TO BE SUPPLIED]</span>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="fizik-display mt-14 text-3xl">{t("clinicPage.pricesTitle")}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PRICE_KEYS.map((key) => (
            <Card key={key}>
              <CardContent className="p-6 text-center">
                <p className="font-semibold text-ink/75">{t(key)}</p>
                <p className="fizik-display mt-3 text-4xl text-clinic-strong">[PRICE]</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="fizik-display mt-14 text-3xl">{t("clinicPage.faqTitle")}</h2>
        <div className="mt-6 grid max-w-3xl gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl border border-ink/10 bg-white/75 p-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-2 leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
