"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Feather, Leaf, Ruler, Scissors, Truck, Wrench } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { buttonVariants } from "@/components/ui/button";
import { getProductById, type Product } from "@/data/products";

const heroProducts = ["puffer-black", "puffer-orange", "puffer-cream"]
  .map(getProductById)
  .filter((p): p is Product => Boolean(p));

const facts = [
  { value: "2019", label: "Founded in a small Bilbao studio" },
  { value: "100%", label: "Recycled down and shell fabric" },
  { value: "10", label: "Pieces in the current collection" },
  { value: "Lifetime", label: "Free repairs on every jacket" },
];

const values = [
  {
    icon: Leaf,
    title: "Recycled by default",
    text: "Every piece is filled with reclaimed down and shelled in recycled nylon. No virgin feathers, no compromise on warmth.",
  },
  {
    icon: Feather,
    title: "Light, not flimsy",
    text: "We tune each baffle by hand so the jacket packs into its own pocket and still holds its shape after years of wear.",
  },
  {
    icon: Wrench,
    title: "Made to be repaired",
    text: "Torn seam or broken zip? Send it back and we fix it for free, for as long as you own it.",
  },
];

const process = [
  { icon: Ruler, title: "Design", text: "Patterns are drafted and fitted on real bodies in our studio." },
  { icon: Scissors, title: "Make", text: "Small-batch production with two family-run workshops in Portugal." },
  { icon: Truck, title: "Deliver", text: "Shipped in recycled packaging, carbon-offset to your door." },
  { icon: Wrench, title: "Repair", text: "Free repairs for life keep every jacket out of landfill." },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

export function AboutView() {
  return (
    <PageTransition>
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <PageHeader
          eyebrow="About Jacket Masters"
          title={
            <>
              Warmth you can
              <br />
              wear for years
            </>
          }
          description="We started Jacket Masters because we were tired of buying a new puffer every winter. So we set out to make one jacket that is warm, light, honest about what it's made of, and built to be repaired instead of replaced."
        >
          <div className="mt-2 flex flex-wrap gap-3">
            <NavLink to="products" className={buttonVariants({ size: "lg" })}>
              Shop the collection
              <ArrowRight />
            </NavLink>
            <NavLink to="contact" className={buttonVariants({ variant: "glass", size: "lg" })}>
              Get in touch
            </NavLink>
          </div>
        </PageHeader>

        <div className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl" />
          {heroProducts.map((product, i) => (
            <motion.div
              key={product.id}
              className="absolute top-1/2 left-1/2 h-[70%] w-[56%]"
              style={{ zIndex: i === 1 ? 2 : 1 }}
              initial={{ opacity: 0, x: "-50%", y: "-40%", rotate: 0 }}
              animate={{
                opacity: 1,
                x: `${-50 + (i - 1) * 38}%`,
                y: i === 1 ? "-52%" : "-46%",
                rotate: (i - 1) * 8,
                scale: i === 1 ? 1.05 : 0.9,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.15 + i * 0.1 }}
            >
              <Image
                src={product.image}
                alt={`${product.colorName} ${product.name}`}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        {...fadeUp}
        aria-label="Jacket Masters in numbers"
        className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4"
      >
        {facts.map((fact) => (
          <div key={fact.label} className="bg-black/30 p-6 backdrop-blur-md lg:p-8">
            <p className="text-3xl font-bold tracking-tight lg:text-4xl">{fact.value}</p>
            <p className="mt-2 text-sm text-white/70">{fact.label}</p>
          </div>
        ))}
      </motion.section>

      <section className="mt-24">
        <motion.h2 {...fadeUp} className="text-3xl font-bold tracking-tight lg:text-4xl">
          What we stand for
        </motion.h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <motion.article
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="rounded-3xl border border-white/10 bg-black/20 p-7 backdrop-blur-md"
            >
              <span className="grid size-12 place-items-center rounded-full bg-white text-neutral-900">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <motion.h2 {...fadeUp} className="text-3xl font-bold tracking-tight lg:text-4xl">
          From sketch to your shoulders
        </motion.h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className="relative flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-black/20 backdrop-blur-md">
                  <Icon className="size-5" />
                </span>
                {i < process.length - 1 && (
                  <span aria-hidden className="hidden h-px flex-1 bg-white/20 lg:block" />
                )}
              </div>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-white/75">{text}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <motion.section
        {...fadeUp}
        className="mt-24 flex flex-col items-start gap-6 rounded-3xl border border-white/10 bg-white p-8 text-neutral-900 lg:flex-row lg:items-center lg:justify-between lg:p-12"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">Find your jacket</h2>
          <p className="mt-2 max-w-md text-sm text-neutral-600">
            Ten pieces, three silhouettes, one promise: we&apos;ll fix it for as long as you wear it.
          </p>
        </div>
        <NavLink
          to="products"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-7 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Browse all products
          <ArrowRight className="size-4" />
        </NavLink>
      </motion.section>
    </PageTransition>
  );
}
