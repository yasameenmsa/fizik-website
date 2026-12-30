"use client";

import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CONTACT } from "@/lib/data";

export function WhatsAppButton() {
  const { t } = useTranslation();
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label={t("common.whatsapp")}
      className="fixed bottom-5 end-5 z-50 flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-4 font-bold text-white shadow-[0_16px_32px_-12px_rgba(31,170,85,0.8)] transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">{t("common.whatsapp")}</span>
    </a>
  );
}
