"use client";

import { NavLink } from "@/components/NavLink";
import { SocialLinks } from "@/components/SocialLinks";
import { routes } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-black/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-12">
        <div className="max-w-sm space-y-3">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg bg-white text-[11px] font-extrabold text-neutral-900">
              JM
            </span>
            <span className="text-sm font-semibold tracking-widest uppercase">Jacket Masters</span>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            Insulated outerwear designed to be worn every day, repaired for life.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
          {routes.map((route) => (
            <NavLink
              key={route.key}
              to={route.key}
              className="text-white/70 capitalize transition hover:text-white"
            >
              {route.label.toLowerCase()}
            </NavLink>
          ))}
        </nav>

        <SocialLinks className="-ml-2" />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/50 sm:px-8 lg:px-12">
          © {new Date().getFullYear()} Jacket Masters. Demo store: the brand, products, prices and
          contact details are fictional, and no orders or messages are processed.
        </p>
      </div>
    </footer>
  );
}
