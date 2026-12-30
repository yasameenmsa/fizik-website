import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-strong focus-visible:ring-offset-2 focus-visible:ring-offset-almond disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-clinic-strong text-white shadow-[0_10px_24px_-10px_rgba(158,66,24,0.65)] hover:bg-clinic-strong/90",
        academy:
          "bg-academy-strong text-white shadow-[0_10px_24px_-10px_rgba(74,107,114,0.65)] hover:bg-academy-strong/90",
        community:
          "bg-community-strong text-white shadow-[0_10px_24px_-10px_rgba(92,102,74,0.65)] hover:bg-community-strong/90",
        whatsapp: "bg-whatsapp text-white hover:brightness-105",
        outline:
          "border-2 border-ink/15 bg-white/60 text-ink hover:border-clinic hover:text-clinic-strong",
        ghost: "text-ink hover:bg-ink/5",
      },
      size: {
        default: "px-6 py-2.5",
        sm: "min-h-10 px-4 py-1.5 text-xs",
        lg: "min-h-12 px-8 py-3 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
