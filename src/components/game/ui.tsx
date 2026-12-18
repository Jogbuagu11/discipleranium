import { cva, type VariantProps } from "class-variance-authority";
import * as Icons from "lucide-react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

const btn = cva(
  "pop pop-press inline-flex items-center justify-center gap-2 rounded-lg font-bold uppercase tracking-wide disabled:pointer-events-none disabled:opacity-45 select-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        amber: "bg-amber text-ink",
        cyan: "bg-cyan text-ink",
        lime: "bg-lime text-ink",
        dark: "bg-secondary text-secondary-foreground",
        paper: "bg-paper text-paper-foreground",
      },
      size: { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2.5 text-sm", lg: "px-6 py-3.5 text-base" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof btn>;
export function Btn({ className, variant, size, type = "button", ...props }: BtnProps) {
  return <button type={type} className={cn(btn({ variant, size }), className)} {...props} />;
}
export const btnClass = btn;

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("pop rounded-xl bg-card p-5 text-card-foreground", className)} {...props} />
  );
}

export function Tag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border-2 border-ink bg-secondary px-2 py-0.5 text-xs font-bold uppercase tracking-wider",
        className,
      )}
      {...props}
    />
  );
}

export function Meter({
  value,
  className,
  label,
}: {
  value: number;
  className?: string;
  label: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(v)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-4 overflow-hidden rounded-full border-2 border-ink bg-ink/60", className)}
    >
      <div
        className="bg-xp h-full rounded-full transition-[width] duration-700"
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

type IconComp = (p: { className?: string; "aria-hidden"?: boolean }) => ReactNode;
export function Icon({ name, className }: { name: string; className?: string }) {
  const C =
    (Icons as unknown as Record<string, IconComp | undefined>)[name] ??
    (Icons.Sparkles as unknown as IconComp);
  return <C className={className ?? ""} aria-hidden />;
}

const AV_BG: Record<string, string> = {
  primary: "bg-primary text-primary-foreground",
  cyan: "bg-cyan text-ink",
  amber: "bg-amber text-ink",
  lime: "bg-lime text-ink",
};
export function Avatar({
  icon,
  color,
  size = "md",
}: {
  icon: string;
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "lg" ? "size-24" : size === "sm" ? "size-10" : "size-16";
  const ic = size === "lg" ? "size-12" : size === "sm" ? "size-5" : "size-8";
  return (
    <span
      className={cn(
        "pop inline-flex shrink-0 -rotate-3 items-center justify-center rounded-2xl",
        dim,
        AV_BG[color] ?? AV_BG["primary"],
      )}
    >
      <Icon name={icon} className={ic} />
    </span>
  );
}

/** Coloured feedback box used by every activity. */
export function Feedback({
  tone,
  title,
  children,
}: {
  tone: "good" | "try" | "info";
  title: string;
  children?: ReactNode;
}) {
  const style =
    tone === "good"
      ? "bg-lime text-ink"
      : tone === "try"
        ? "bg-amber text-ink"
        : "bg-cyan text-ink";
  const icon = tone === "good" ? "CircleCheck" : tone === "try" ? "Lightbulb" : "Info";
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("pop animate-pop-in mt-4 flex gap-3 rounded-lg p-3.5", style)}
    >
      <Icon name={icon} className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 text-sm leading-relaxed">
        <p className="font-extrabold uppercase tracking-wide">{title}</p>
        {children ? <div className="mt-1 font-medium">{children}</div> : null}
      </div>
    </div>
  );
}
