"use client";

import { useState } from "react";
import { CalendarDays, FileSpreadsheet, LogOut, Shield } from "lucide-react";
import { OperateServicesLogo } from "@/components/OperateServicesLogo";
import { AdminLoginScreen } from "@/components/admin/AdminLoginScreen";
import { BreakdownQuotationBuilder } from "@/components/quotations/BreakdownQuotationBuilder";
import { MonthlyQuotationBuilder } from "@/components/quotations/MonthlyQuotationBuilder";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { AdminAuthProvider, useAuth, type AdminAuthUser } from "@/lib/auth";

export type QuotationSectionType = "monthly" | "per-day" | "security-guard";

const QUOTATION_SECTIONS: {
  id: QuotationSectionType;
  label: string;
  description: string;
  icon: typeof CalendarDays;
}[] = [
  {
    id: "monthly",
    label: "Monthly Quotation",
    description: "Fixed monthly manpower supply rates with dynamic service & duty table.",
    icon: CalendarDays,
  },
  {
    id: "per-day",
    label: "Per Day Basis Quotation",
    description:
      "Multi-role per-day & 26-day statutory cost breakdown (Basic, ESI, EPF, Admin, Reliever).",
    icon: FileSpreadsheet,
  },
  {
    id: "security-guard",
    label: "Only For Security Guard Quotation",
    description:
      "Detailed Security Guard monthly cost breakdown including Bonus & Round Off.",
    icon: Shield,
  },
];

function AdminQuotationsWorkspace() {
  const { status, user, logout } = useAuth();
  const [activeType, setActiveType] = useState<QuotationSectionType>("monthly");

  if (status !== "authenticated") {
    return <AdminLoginScreen />;
  }

  const currentMeta =
    QUOTATION_SECTIONS.find((s) => s.id === activeType) ?? QUOTATION_SECTIONS[0]!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <OperateServicesLogo variant="dark" />
            <div className="hidden h-5 w-px bg-border sm:block" />
            <div className="hidden sm:block">
              <p className="text-xs font-bold tracking-wide text-primary uppercase">
                Admin Panel
              </p>
              <p className="text-[11px] text-muted-foreground">Quotations</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden text-right text-xs sm:block">
                <p className="font-semibold text-foreground">{user.name}</p>
                <p className="text-[11px] text-muted-foreground">{user.email}</p>
              </div>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void logout()}
              className="gap-1.5"
            >
              <LogOut className="size-3.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6">
        {/* Dedicated Section Header + Quick Section Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
          <div>
            <h2 className="text-base font-bold text-foreground">{currentMeta.label}</h2>
            <p className="text-xs text-muted-foreground">{currentMeta.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-muted/60 p-1">
            {QUOTATION_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeType === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveType(sec.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-background font-semibold text-primary shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="size-3.5" />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Render completely separate section per selected Quotation option */}
        {activeType === "monthly" ? (
          <MonthlyQuotationBuilder key="monthly" />
        ) : activeType === "per-day" ? (
          <BreakdownQuotationBuilder key="per-day" variant="PER_DAY" />
        ) : (
          <BreakdownQuotationBuilder key="security-guard" variant="SECURITY_GUARD" />
        )}
      </main>
    </div>
  );
}

export function AdminPortalClient({
  initialUser,
}: {
  initialUser: AdminAuthUser | null;
}) {
  return (
    <AdminAuthProvider initialUser={initialUser}>
      <Toaster position="top-right" richColors />
      <AdminQuotationsWorkspace />
    </AdminAuthProvider>
  );
}
