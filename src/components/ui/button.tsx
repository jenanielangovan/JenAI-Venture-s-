import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "accent";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] focus:outline-none focus:ring-1 focus:ring-accent/40",
          // Variants
          variant === "primary" && "bg-white text-[#030303] hover:bg-neutral-200 shadow-[0_2px_8px_rgba(255,255,255,0.15)]",
          variant === "accent" && "bg-accent text-accent-foreground hover:bg-amber-400 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] font-semibold",
          variant === "secondary" && "bg-neutral-900 border border-white/10 hover:border-white/20 hover:bg-neutral-800 text-white",
          variant === "ghost" && "hover:bg-white/5 text-neutral-400 hover:text-white",
          variant === "danger" && "bg-red-950/40 border border-red-500/20 text-red-400 hover:bg-red-900/40 hover:border-red-500/30",
          // Sizes
          size === "sm" && "h-8 px-3 text-xs rounded-md",
          size === "md" && "h-9 px-4 py-2",
          size === "lg" && "h-11 px-8 rounded-xl text-base",
          size === "icon" && "h-9 w-9 p-0",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
