"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * "The care-path spiral" — Concept 1's one memorable element on condition
 * pages. A winding thread starts at the triskelion, passes the three visit
 * stops (existing clinician-review placeholders) and ends at the booking
 * button, so the path from this problem to an assessment is one stroke.
 * Copy is unchanged; reduced motion renders the stops statically.
 */
export function CarePath({
  steps,
  bookHref,
  bookLabel,
}: {
  steps: { title: string; text: string }[];
  bookHref: string;
  bookLabel: string;
}) {
  return (
    <div className="relative mx-auto max-w-2xl ps-16">
      {/* Origin of the thread: the supplied seal inside a dashed coil */}
      <div className="absolute start-1.5 top-0 z-10">
        <div className="grid size-14 place-items-center rounded-full border-2 border-dashed border-clinic/50">
          <Image
            src="/branding/icon.png"
            alt=""
            width={96}
            height={96}
            className="size-10 rounded-full object-cover shadow-[0_10px_20px_-12px_rgba(43,37,34,0.6)] ring-1 ring-ink/10"
          />
        </div>
      </div>

      {/* Winding thread, starting below the coil */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 600"
        preserveAspectRatio="none"
        className="absolute bottom-6 start-0 top-[3.75rem] w-16 text-clinic/60"
      >
        <path
          d="M32 0 C56 50 8 100 32 150 C56 200 8 250 32 300 C56 350 8 400 32 450 C56 500 8 550 32 600"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="2 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="space-y-7 pt-20">
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span
              aria-hidden
              className="absolute -start-14 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border-4 border-almond bg-clinic-strong font-bold text-white shadow"
            >
              {i + 1}
            </span>
            <BlurFade inView delay={i * 0.12}>
              <Card>
                <CardHeader>
                  <CardTitle>{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-ink/75">{step.text}</p>
                </CardContent>
              </Card>
            </BlurFade>
          </li>
        ))}

        {/* Endpoint of the path: booking */}
        <li className="relative">
          <span
            aria-hidden
            className="absolute -start-14 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border-4 border-almond bg-ink text-white shadow"
          >
            <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
          </span>
          <BlurFade inView delay={steps.length * 0.12}>
            <Link
              href={bookHref}
              className="flex min-h-14 items-center justify-center rounded-3xl bg-clinic-strong px-6 py-4 text-center text-lg font-bold text-white shadow-[0_18px_36px_-18px_rgba(158,66,24,0.8)] transition-colors hover:bg-clinic-strong/90"
            >
              {bookLabel}
            </Link>
          </BlurFade>
        </li>
      </ol>
    </div>
  );
}
