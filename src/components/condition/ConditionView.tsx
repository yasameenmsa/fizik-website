"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CarePath } from "@/components/condition/CarePath";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Condition } from "@/lib/data";

const URGENT: Record<string, string> = {
  ar: "[نص قيد مراجعة الأخصائي: العلامات التي تستدعي رعاية عاجلة لهذه الحالة — تُستكمل قبل النشر.]",
  en: "[Clinician-review placeholder: warning signs for this condition that need urgent care — completed before publishing.]",
};

export function ConditionView({ condition }: { condition: Condition }) {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const bookHref = `/book?problem=${condition.slug}`;

  const steps = [
    { title: t("journey.step1Title"), text: t("journey.step1Text") },
    { title: t("journey.step2Title"), text: t("journey.step2Text") },
    { title: t("journey.step3Title"), text: t("journey.step3Text") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <Link
        href="/clinic"
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-clinic-strong hover:underline"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
        {t("condition.backToClinic")}
      </Link>

      <div className="mt-4 grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div>
          <Badge variant="clinic" className="mb-4">
            <AlertTriangle className="size-3.5" aria-hidden />
            {t("condition.clinicianReview")}
          </Badge>
          <h1 className="fizik-display text-4xl leading-tight sm:text-5xl">{condition.title[lang]}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">{condition.blurb[lang]}</p>
          <Link
            href={bookHref}
            className="mt-7 inline-flex min-h-12 items-center rounded-full bg-clinic-strong px-8 py-3 font-bold text-white shadow-[0_14px_30px_-12px_rgba(158,66,24,0.7)] hover:bg-clinic-strong/90"
          >
            {t("condition.bookFor")}
          </Link>
        </div>

        <Card className="border-clinic-strong/30 bg-clinic/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <AlertTriangle className="size-6 shrink-0 text-clinic-strong" aria-hidden />
              {t("condition.urgentTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed text-ink/80">{URGENT[lang]}</p>
          </CardContent>
        </Card>
      </div>

      {/* The one memorable element of this page: the care path */}
      <h2 className="fizik-display mb-10 mt-16 text-center text-3xl sm:text-4xl">
        {t("condition.assessmentTitle")}
      </h2>
      <CarePath steps={steps} bookHref={bookHref} bookLabel={t("condition.bookFor")} />

      <Card className="mx-auto mt-14 max-w-xl">
        <CardHeader>
          <CardTitle>{t("condition.therapistTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-clinic/15 text-clinic-strong">
            <UserRound className="size-8" aria-hidden />
          </span>
          <span>
            <span className="block font-bold text-ink/75">[THERAPIST NAME]</span>
            <span className="text-sm text-ink/75">[CREDENTIALS TO BE SUPPLIED]</span>
          </span>
        </CardContent>
      </Card>
    </div>
  );
}
