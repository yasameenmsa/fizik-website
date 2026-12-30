"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface TimelineStep {
  title: string;
  text: string;
}

/**
 * Journey timeline — one of only two animated moments in the product
 * (with the spiral). Reveal animations come from Magic UI BlurFade and
 * respect reduced-motion via the motion library's defaults.
 */
export function JourneyTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative mx-auto grid max-w-3xl gap-8 ps-14 sm:ps-0">
      <span
        aria-hidden
        className="absolute bottom-6 start-6 top-6 w-0 border-s-2 border-dashed border-clinic/40 sm:start-1/2"
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative sm:grid sm:grid-cols-2 sm:gap-14">
          <span
            aria-hidden
            className="absolute -start-14 top-6 grid size-12 place-items-center rounded-full border-4 border-almond bg-clinic-strong font-bold text-white shadow-lg sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2"
          >
            {i + 1}
          </span>
          <BlurFade inView delay={i * 0.12} className={i % 2 ? "sm:col-start-2" : "sm:col-start-1"}>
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
    </ol>
  );
}
