"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { hrefFor, isHashRouting, type RouteKey } from "@/lib/routes";

type NavLinkProps = Omit<ComponentProps<"a">, "href"> & { to: RouteKey };

/** Enlace interno: <Link> del App Router o ancla #hash en la vista previa estática. */
export function NavLink({ to, onClick, ...props }: NavLinkProps) {
  if (isHashRouting) {
    return (
      <a
        href={hrefFor(to)}
        onClick={(event) => {
          onClick?.(event);
          window.scrollTo({ top: 0 });
        }}
        {...props}
      />
    );
  }
  return <Link href={hrefFor(to)} onClick={onClick} {...props} />;
}
