import * as React from "react";
import { cn } from "@/lib/utils";

// === SKELETON ===
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-neutral-900 shimmer-bg shimmer-bg-animated", className)}
      style={{
        backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 2.5s infinite linear",
      }}
      {...props}
    />
  );
}
