"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 pt-10 pb-20 sm:px-8 lg:px-12 lg:pt-16",
        className,
      )}
    >
      {children}
    </motion.main>
  );
}
