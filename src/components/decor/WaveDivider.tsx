import { cn } from "@/lib/utils";

/** Curved section divider (brand shape language). Colour via text-* (fill). */
export function WaveDivider({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={cn("block h-10 w-full sm:h-14", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0,48 C240,96 480,0 720,32 C960,64 1200,96 1440,40 L1440,90 L0,90 Z"
      />
    </svg>
  );
}
