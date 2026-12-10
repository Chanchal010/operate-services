"use client";

import { cn } from "@/lib/utils";

interface AcsLogoProps {
  compact?: boolean;
  initials?: string;
  subtitle?: string;
  className?: string;
}

export function AcsLogo({
  compact = false,
  initials = "OPERATE SERVICES",
  subtitle = "Admin Panel",
  className,
}: AcsLogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1 shadow-xs">
        <img
          src="/images/operateservices_logo.png"
          alt="Operate Services Admin"
          className="size-full object-contain"
        />
      </div>
      {!compact && (
        <div className="min-w-0 leading-tight">
          <div className="truncate text-xs font-extrabold tracking-wide uppercase">
            <span className="text-[#001C36]">OPERATE</span>{" "}
            <span className="text-[#F09200]">SERVICES</span>
          </div>
          <div className="truncate text-[11px] font-medium text-muted-foreground">
            {subtitle}
          </div>
        </div>
      )}
    </div>
  );
}
