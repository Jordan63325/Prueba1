import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

/* lucide-react ya no incluye iconos de marcas, así que se definen aquí con trazo
   compatible con el estilo de lucide (stroke 1.75, 24×24). */
const base: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function InstagramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H9v3h2.5V21" />
    </svg>
  );
}

function DribbbleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.6 3.7c3.3 4.3 5.6 9.4 6.9 16.3" />
      <path d="M3.1 10.4c5.6.2 10.6-.9 14.9-4.4" />
      <path d="M5.8 18.4c3.6-4.4 8.6-6 15.1-4.5" />
    </svg>
  );
}

function BehanceIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6h5.2a2.8 2.8 0 0 1 0 5.6H3z" />
      <path d="M3 11.6h6a3.2 3.2 0 0 1 0 6.4H3z" />
      <path d="M14.5 14h6.3a3.2 3.2 0 1 0-.9 2.6" />
      <path d="M15 7.5h4.5" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Dribbble", href: "https://dribbble.com", Icon: DribbbleIcon },
  { label: "Behance", href: "https://behance.net", Icon: BehanceIcon },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-9 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
