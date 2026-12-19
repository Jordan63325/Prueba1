import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, description, className, children }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4", className)}>
      <span className="w-fit rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
        {eyebrow}
      </span>
      <h1 className="text-4xl leading-tight font-bold tracking-tight lg:text-6xl">{title}</h1>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>
      )}
      {children}
    </header>
  );
}
