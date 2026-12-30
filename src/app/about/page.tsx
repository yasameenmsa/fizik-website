"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * "The triskelion triptych" — Concept 1's one memorable element on About.
 * Three copies of the supplied seal, turned 120° apart, labelled with the
 * brand's own words (Body · Mind · Soul). One turns, all three turn:
 * inseparable. Hover or keyboard focus triggers the turn; it is motion-safe
 * only and purely decorative, and the page clips the rotated bounds so the
 * medallions can never cause horizontal overflow on small screens.
 */
const TRIPTYCH = [
  { key: "body", ring: "border-clinic", label: "text-clinic-strong", base: -18 },
  { key: "mind", ring: "border-academy", label: "text-academy-strong", base: 102 },
  { key: "soul", ring: "border-community", label: "text-community-strong", base: 222 },
] as const;

export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="min-w-0">
          <Badge variant="soft" className="mb-4">FIZIK</Badge>
          <h1 className="fizik-display text-5xl leading-tight">{t("about.title")}</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
        </div>

        <div
          role="group"
          tabIndex={0}
          className="group mx-auto flex w-full min-w-0 max-w-md items-end justify-center gap-2 px-2 pb-3 pt-2 sm:gap-6 sm:px-4"
        >
          {TRIPTYCH.map((part) => (
            <figure key={part.key} className="flex shrink-0 flex-col items-center gap-2 sm:gap-3">
              <div
                style={{ transform: `rotate(${part.base}deg)` }}
                className={cn(
                  "size-20 overflow-hidden rounded-full border-4 bg-white shadow-[0_16px_30px_-16px_rgba(43,37,34,0.5)] sm:size-32",
                  part.ring,
                )}
              >
                <div className="size-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:rotate-[120deg] motion-safe:group-focus-visible:rotate-[120deg]">
                  <Image
                    src="/branding/icon.png"
                    alt=""
                    width={160}
                    height={160}
                    className="size-full rounded-full object-cover"
                  />
                </div>
              </div>
              <figcaption className={cn("fizik-display text-xl sm:text-2xl", part.label)}>
                {t(`about.${part.key}`)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
