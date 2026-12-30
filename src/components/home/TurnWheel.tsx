"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { CalendarHeart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/components/providers/I18nProvider";
import { BRANCHES, type Branch } from "@/lib/data";
import { cn } from "@/lib/utils";

type BranchKey = Branch["key"];

/** The triskelion turns so the chosen branch arm comes to the top. */
const ROTATION: Record<BranchKey, number> = { clinic: 0, academy: 120, community: 240 };
const BRANCH_ORDER: BranchKey[] = ["clinic", "academy", "community"];

/**
 * "The Turn" — Concept 1's signature interaction, home page only.
 * The supplied triskelion seal rotates 120° toward the chosen branch, that
 * branch's arc brightens, and the hero floods with its colour before the
 * browser follows the link. The Book hub below the wheel never moves.
 * Nothing moves on its own: no orbit, no loop. With reduced motion the turn
 * is skipped and every link behaves like a plain link.
 */

// Layout of the wheel (percent of the square box): ring centre + branch arms.
const RING_CENTER = { left: "50%", top: "47%" };
const POSITION: Record<BranchKey, { left: string; top: string }> = {
  clinic: { left: "50%", top: "9%" },
  academy: { left: "82%", top: "64%" },
  community: { left: "18%", top: "64%" },
};

const ACTIVE_STYLES: Record<BranchKey, string> = {
  clinic: "border-clinic-strong bg-clinic-strong text-white",
  academy: "border-academy-strong bg-academy-strong text-white",
  community: "border-community-strong bg-community-strong text-white",
};

const DOT_STYLES: Record<BranchKey, string> = {
  clinic: "bg-clinic",
  academy: "bg-academy",
  community: "bg-community",
};

const ARC_COLORS: Record<BranchKey, string> = {
  clinic: "#C66231",
  academy: "#85A2A6",
  community: "#88917C",
};

function polar(angleDeg: number, r: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
}

/** Three 100° arcs with 20° gaps — one per branch, one per spiral. */
const RING_ARCS = BRANCH_ORDER.map((key, i) => {
  const r = 46;
  const start = i * 120 - 90 + 10;
  const end = start + 100;
  const a = polar(start, r);
  const b = polar(end, r);
  return {
    key,
    d: `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`,
  };
});

export function TurnWheel({
  active,
  onActiveChange,
}: {
  active: BranchKey | null;
  onActiveChange: (branch: BranchKey | null) => void;
}) {
  const { lang } = useLanguage();
  const { t } = useTranslation();
  const router = useRouter();
  const [leaving, setLeaving] = useState<BranchKey | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function enterBranch(
    event: React.MouseEvent<HTMLAnchorElement>,
    key: BranchKey,
    href: string,
  ) {
    // Modified clicks (new tab, etc.) behave like normal links.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    event.preventDefault();
    onActiveChange(key);
    setLeaving(key);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => router.push(href), 480);
  }

  const rotation = active ? ROTATION[active] : 0;

  return (
    <div
      role="group"
      aria-label={t("hero.pickBranch")}
      className="mx-auto w-full max-w-[20rem] select-none"
      onMouseLeave={() => {
        if (!leaving) onActiveChange(null);
      }}
    >
      <div className="relative aspect-square w-full">
        {/* Soft backdrop disc */}
        <div
          aria-hidden
          className="absolute size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 shadow-[inset_0_2px_18px_rgba(43,37,34,0.08)] transition-colors duration-500 motion-reduce:transition-none"
          style={{ left: RING_CENTER.left, top: RING_CENTER.top }}
        />

        {/* Three branch arcs around the seal */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute size-[74%] -translate-x-1/2 -translate-y-1/2"
          style={{ left: RING_CENTER.left, top: RING_CENTER.top }}
        >
          {RING_ARCS.map(({ key, d }) => (
            <path
              key={key}
              d={d}
              fill="none"
              stroke={ARC_COLORS[key]}
              strokeWidth="5"
              strokeLinecap="round"
              className={cn(
                "transition-opacity duration-300 motion-reduce:transition-none",
                active && active !== key ? "opacity-30" : "opacity-95",
              )}
            />
          ))}
        </svg>

        {/* The supplied triskelion seal — turns toward the chosen branch */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: RING_CENTER.left, top: RING_CENTER.top }}
        >
          <div
            style={{ transform: `rotate(${rotation}deg)` }}
            className="size-36 rounded-full bg-white p-1 shadow-[0_24px_48px_-20px_rgba(158,66,24,0.6)] ring-4 ring-white/70 transition-transform duration-500 ease-out motion-reduce:transition-none sm:size-44"
          >
            <Image
              src="/branding/icon.png"
              alt="Fizik triskelion"
              width={192}
              height={192}
              priority
              className="size-full rounded-full object-cover"
            />
          </div>
        </div>

        {/* Branch arms */}
        {BRANCHES.map((branch) => {
          const isActive = active === branch.key;
          return (
            <Link
              key={branch.key}
              href={branch.href}
              style={POSITION[branch.key]}
              onMouseEnter={() => {
                if (!leaving) onActiveChange(branch.key);
              }}
              onFocus={() => onActiveChange(branch.key)}
              onClick={(event) => enterBranch(event, branch.key, branch.href)}
              className={cn(
                "absolute z-10 inline-flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold shadow-[0_12px_24px_-16px_rgba(43,37,34,0.6)] transition-all duration-200 motion-reduce:transition-none",
                isActive
                  ? cn(ACTIVE_STYLES[branch.key], "scale-105")
                  : "border-ink/10 bg-white/95 text-ink hover:border-ink/25",
              )}
            >
              <span aria-hidden className={cn("size-2.5 rounded-full", DOT_STYLES[branch.key])} />
              {branch.name[lang]}
            </Link>
          );
        })}
      </div>

      {/* The hub that never moves: booking sits below the wheel, clear of the arcs */}
      <div className="mt-5 flex justify-center">
        <Link
          href="/book"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-clinic-strong px-4 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(158,66,24,0.85)] transition-colors hover:bg-clinic-strong/90"
        >
          <CalendarHeart className="size-4" aria-hidden />
          {t("common.bookNow")}
        </Link>
      </div>
    </div>
  );
}
