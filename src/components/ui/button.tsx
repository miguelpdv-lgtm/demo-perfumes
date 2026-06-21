import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-sm uppercase tracking-luxe transition-all duration-500 ease-[var(--ease-lux)] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        // Champagne-gold outline that fills on hover — the signature CTA.
        default:
          "border border-gold/60 text-gold-light px-9 py-4 overflow-hidden before:absolute before:inset-0 before:-z-10 before:bg-gold before:origin-left before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-700 before:ease-[var(--ease-lux)] hover:text-ink",
        solid:
          "bg-gold text-ink px-9 py-4 hover:bg-gold-light",
        ghost:
          "text-ivory-dim hover:text-gold-light px-4 py-2",
        link: "text-gold-light underline-offset-8 hover:underline px-0 py-0",
      },
      size: {
        default: "",
        sm: "text-xs px-6 py-3",
        lg: "text-base px-12 py-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
