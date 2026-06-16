import * as React from "react";
import { cn } from "@/lib/utils";

// === BADGE ===
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "danger" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        // Variants
        variant === "default" && "border-transparent bg-white text-[#030303]",
        variant === "secondary" && "border-white/10 bg-neutral-900 text-neutral-300",
        variant === "success" && "border-green-500/20 bg-green-950/40 text-green-400",
        variant === "warning" && "border-amber-500/20 bg-amber-950/40 text-amber-400",
        variant === "danger" && "border-red-500/20 bg-red-950/40 text-red-400",
        variant === "accent" && "border-amber-500/30 bg-gradient-to-r from-amber-600/20 to-amber-500/10 text-accent font-semibold",
        className
      )}
      {...props}
    />
  );
}

// === AVATAR ===
export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback: string;
}

export function Avatar({ className, src, fallback, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/10 bg-neutral-900 justify-center items-center text-xs font-semibold text-neutral-300",
        className
      )}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="avatar" className="aspect-square h-full w-full object-cover" />
      ) : (
        <span>{fallback.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}
