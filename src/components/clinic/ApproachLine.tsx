"use client";

import Image from "next/image";
import { BookOpen, HandHeart, ShieldCheck, type LucideIcon } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const ICONS: LucideIcon[] = [BookOpen, ShieldCheck, HandHeart];

/**
 * "The approach line" — Concept 1's one memorable element on the Clinic page.
 * A single thread uncoils from the triskelion and threads the three stops
 * already named in the brief: Education → Prevention → Active patient
 * involvement. No new copy is added; reduced motion renders it statically.
 */
export function ApproachLine({ steps }: { steps: { title: string }[] }) {
  return (
    <div className="relative max-w-3xl ps-16">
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
      {/* The uncoiled thread */}
      <div
        aria-hidden
        className="absolute bottom-6 start-8 top-[3.75rem] w-0 border-s-2 border-dashed border-clinic/45"
      />
      <ol className="space-y-8 pt-20">
        {steps.map((step, i) => {
          const Icon = ICONS[i] ?? BookOpen;
          return (
            <li key={step.title} className="relative">
              <span
                aria-hidden
                className="absolute -start-14 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border-4 border-almond bg-clinic-strong text-base font-bold text-white shadow"
              >
                {i + 1}
              </span>
              <BlurFade inView delay={i * 0.12}>
                <div className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white/75 p-5 shadow-[0_18px_40px_-28px_rgba(43,37,34,0.45)] sm:p-6">
                  <h3 className="fizik-display text-2xl leading-snug sm:text-3xl">{step.title}</h3>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-clinic/15 text-clinic-strong">
                    <Icon className="size-6" aria-hidden />
                  </span>
                </div>
              </BlurFade>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
