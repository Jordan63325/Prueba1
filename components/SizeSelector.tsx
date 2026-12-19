"use client";

import { motion } from "framer-motion";
import type { Size } from "@/data/products";
import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: readonly Size[];
  value: Size;
  onChange: (size: Size) => void;
  className?: string;
}

export function SizeSelector({ sizes, value, onChange, className }: SizeSelectorProps) {
  return (
    <div role="group" aria-labelledby="size-label" className={cn("flex items-center gap-3", className)}>
      {sizes.map((size) => {
        const selected = size === value;
        return (
          <button
            key={size}
            type="button"
            aria-pressed={selected}
            aria-label={`Size ${size}`}
            onClick={() => onChange(size)}
            className={cn(
              "relative grid size-12 cursor-pointer place-items-center rounded-full border text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none",
              selected
                ? "border-white text-neutral-900"
                : "border-white/10 bg-black/20 text-white backdrop-blur-md hover:bg-black/35",
            )}
          >
            {selected && (
              <motion.span
                layoutId="size-pill"
                className="absolute inset-0 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative">{size}</span>
          </button>
        );
      })}
    </div>
  );
}
