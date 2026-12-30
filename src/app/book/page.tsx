"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BookingForm } from "@/components/booking/BookingForm";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT } from "@/lib/data";

export default function BookPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <Badge variant="clinic" className="mb-2 w-fit">{t("nav.bookCta")}</Badge>
            <CardTitle className="text-4xl">{t("booking.title")}</CardTitle>
            <p className="text-ink/70">{t("booking.subtitle")}</p>
          </CardHeader>
          <CardContent>
            <BookingForm />
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardContent className="flex flex-col gap-3 p-6">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-bold text-white hover:brightness-105"
              >
                <MessageCircle className="size-5" aria-hidden />
                {t("contact.whatsappNow")}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white/70 px-6 font-bold text-ink hover:border-clinic hover:text-clinic-strong"
              >
                <Phone className="size-5" aria-hidden />
                <span dir="ltr">{CONTACT.phoneDisplay}</span>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
