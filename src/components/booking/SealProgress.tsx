"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/** Three studs at 120° around the seal (top, lower-right, lower-left). */
const STUDS = [0, 1, 2].map((i) => {
  const angle = (-90 + i * 120) * (Math.PI / 180);
  return { x: 50 + 44 * Math.cos(angle), y: 50 + 44 * Math.sin(angle) };
});

/**
 * "The centre seal" — Concept 1's one memorable element on the Booking page.
 * One stud of the seal inks in for each completed group of the form
 * (details → concern & time → consent). Deliberately not circular arcs,
 * so it can never be mistaken for a loading spinner. Purely visual: the
 * form's real labels, errors and states carry all the meaning.
 */
export function SealProgress({
  progress,
  size = 56,
}: {
  progress: 0 | 1 | 2 | 3;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-[14%] overflow-hidden rounded-full bg-white shadow-[0_8px_18px_-12px_rgba(43,37,34,0.55)] ring-1 ring-ink/10">
        <Image
          src="/branding/icon.png"
          alt=""
          width={128}
          height={128}
          className={cn(
            "size-full rounded-full object-cover transition-opacity duration-500 motion-reduce:transition-none",
            progress === 0 ? "opacity-45" : progress === 1 ? "opacity-70" : progress === 2 ? "opacity-85" : "opacity-100",
          )}
        />
      </div>
      {STUDS.map((stud, i) => (
        <span
          key={i}
          style={{ left: `${stud.x}%`, top: `${stud.y}%` }}
          className={cn(
            "absolute size-[17%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-almond transition-colors duration-300 motion-reduce:transition-none",
            i < progress ? "bg-clinic-strong" : "bg-ink/20",
          )}
        />
      ))}
    </div>
  );
}
