import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full font-semibold tabular-nums whitespace-nowrap",
  {
    variants: {
      variant: {
        solid: "bg-white text-neutral-900",
        glass: "border border-white/10 bg-black/20 text-white backdrop-blur-md",
        accent: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        dot: "h-5 min-w-5 px-1 text-[10px]",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  },
);

function Badge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
