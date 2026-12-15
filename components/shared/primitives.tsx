import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "border-border bg-surface-2 text-muted inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        className,
      )}
      {...props}
    />
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-mono text-sm transition-colors focus-visible:outline-2 min-h-11";
const buttonVariants = {
  primary: "border border-accent bg-accent text-accent-fg hover:bg-accent/85",
  secondary: "border border-border-strong bg-transparent text-fg hover:border-accent hover:text-accent",
  ghost: "text-muted hover:text-fg hover:bg-surface-2",
} as const;

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: keyof typeof buttonVariants };

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonBase, buttonVariants[variant], className)} {...props} />;
}

type ExternalButtonProps = ComponentProps<"a"> & { variant?: keyof typeof buttonVariants };

/** External links open in a new tab with safe rel attributes. */
export function ExternalButton({ variant = "secondary", className, children, ...props }: ExternalButtonProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={cn(buttonBase, buttonVariants[variant], className)} {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-border border-b pt-14 pb-10 sm:pt-20">
      {eyebrow ? <p className="text-accent mb-3 font-mono text-xs tracking-[0.18em] uppercase">{eyebrow}</p> : null}
      <h1 className="border-accent-2 border-l-[3px] pl-4 text-3xl font-normal text-balance sm:text-5xl">{title}</h1>
      {description ? <div className="text-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{description}</div> : null}
      {children}
    </header>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? <p className="text-accent mb-2 font-mono text-xs tracking-[0.18em] uppercase">{eyebrow}</p> : null}
        <h2 id={id} className="border-accent-2 border-l-[3px] pl-3 text-2xl font-normal sm:text-3xl">
          {title}
        </h2>
        {description ? <p className="text-muted mt-2 max-w-2xl">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("card-glow border-border bg-surface rounded-2xl border p-6", className)} {...props} />;
}
