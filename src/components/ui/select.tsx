import * as React from "react";
import { cn } from "@/lib/utils";

// === SELECT COMPONENT ===
export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          className={cn(
            "flex h-9 w-full rounded-lg border border-white/10 bg-neutral-900 px-3 py-1 text-sm text-white shadow-inner focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/40 focus-visible:border-accent/40 disabled:cursor-not-allowed disabled:opacity-50 appearance-none transition-all pr-8",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500 text-xs">
          ▼
        </span>
      </div>
    );
  }
);
Select.displayName = "Select";
