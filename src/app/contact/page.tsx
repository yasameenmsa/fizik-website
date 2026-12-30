"use client";

import Image from "next/image";
import { Clock, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT } from "@/lib/data";

export default function ContactPage() {
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const rows = [
    { icon: Phone, label: t("contact.phoneLabel"), value: CONTACT.phoneDisplay, href: CONTACT.phoneHref, ltr: true },
    { icon: Mail, label: t("contact.emailLabel"), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Instagram, label: t("contact.instagramLabel"), value: CONTACT.instagramHandle, href: CONTACT.instagramHref },
    { icon: Clock, label: t("contact.hoursLabel"), value: t("contact.hoursPlaceholder") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Badge variant="soft" className="mb-4">FIZIK</Badge>
          <h1 className="fizik-display text-5xl">{t("contact.title")}</h1>
          <p className="mt-3 max-w-xl text-lg text-ink/75">{t("contact.intro")}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-clinic-strong px-7 font-bold text-white hover:bg-clinic-strong/90"
            >
              <Phone className="size-5" aria-hidden /> {t("contact.callNow")}
            </a>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-7 font-bold text-white hover:brightness-105"
            >
              <MessageCircle className="size-5" aria-hidden /> {t("contact.whatsappNow")}
            </a>
          </div>
        </div>

        {/* The one memorable element of this page: the arched address doorway
            with the small triskelion pin. */}
        <div className="relative mx-auto w-full max-w-[18rem]">
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 top-3 rounded-b-[2rem] rounded-t-[999px] bg-buff/45"
            style={{ transform: "rotate(-3deg)" }}
          />
          <figure className="relative overflow-hidden rounded-b-[2rem] rounded-t-[999px] border-[3px] border-clinic bg-almond-deep/60 px-6 pb-8 pt-24 text-center shadow-[0_28px_55px_-24px_rgba(43,37,34,0.5)]">
            <Image
              src="/branding/pattern-zoomed.png"
              alt=""
              width={480}
              height={560}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-clinic-strong/85 via-clinic-strong/30 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-2.5 rounded-b-[1.7rem] rounded-t-[999px] border border-white/50"
            />
            <div className="relative mx-auto w-fit">
              <span className="grid size-20 place-items-center overflow-hidden rounded-full bg-white shadow-[0_18px_30px_-14px_rgba(43,37,34,0.55)] ring-4 ring-white/70">
                <Image
                  src="/branding/icon.png"
                  alt=""
                  width={160}
                  height={160}
                  className="size-full rounded-full object-cover"
                />
              </span>
            </div>
            <figcaption className="relative mt-7">
              <p className="text-xs font-bold tracking-wide text-white/95">{t("contact.addressLabel")}</p>
              <p className="fizik-display mt-1 text-3xl leading-snug text-white drop-shadow-[0_2px_10px_rgba(43,37,34,0.4)]">
                {CONTACT.address[lang]}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((row) => (
          <Card key={row.label}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <row.icon className="size-5 text-clinic-strong" aria-hidden />
                {row.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  dir={row.ltr ? "ltr" : undefined}
                  className="break-all font-semibold text-ink/85 hover:text-clinic-strong"
                >
                  {row.value}
                </a>
              ) : (
                <span className="font-semibold text-ink/85">{row.value}</span>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
