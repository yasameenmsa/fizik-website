import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex min-h-11 w-full rounded-2xl border border-ink/15 bg-white px-4 py-2 text-base text-ink placeholder:text-ink/70 focus-visible:border-clinic focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic/40 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
