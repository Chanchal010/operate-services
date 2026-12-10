"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ConfigProvider, Modal } from "antd";
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  LogOut,
  Menu,
  PanelLeft,
  ScrollText,
  Search,
  Shield,
  ShieldAlert,
  X,
} from "lucide-react";
import { AcsLogo } from "@/components/acs/AcsLogo";
import { AdminLoginScreen } from "@/components/admin/AdminLoginScreen";
import { BreakdownQuotationBuilder } from "@/components/quotations/BreakdownQuotationBuilder";
import { MonthlyQuotationBuilder } from "@/components/quotations/MonthlyQuotationBuilder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { AdminAuthProvider, useAuth, type AdminAuthUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export type QuotationSectionType = "monthly" | "per-day" | "security-guard";

const QUOTATION_SECTIONS: {
  id: QuotationSectionType;
  label: string;
  description: string;
  keywords: string[];
  icon: typeof CalendarDays;
}[] = [
  {
    id: "monthly",
    label: "Monthly Quotation",
    description: "Fixed monthly manpower supply rates with dynamic service & duty table.",
    keywords: ["monthly", "rate", "manpower supply", "docx", "word"],
    icon: CalendarDays,
  },
  {
    id: "per-day",
    label: "Per Day Basis Quotation",
    description:
      "Multi-role per-day & 26-day statutory cost breakdown (Basic, ESI, EPF, Admin, Reliever).",
    keywords: ["per day", "per-day", "daily", "housekeeping", "supervisor", "reliever"],
    icon: FileSpreadsheet,
  },
  {
    id: "security-guard",
    label: "Only For Security Guard Quotation",
    description:
      "Detailed Security Guard monthly cost breakdown including Bonus & Round Off.",
    keywords: ["security guard", "guard", "bonus", "round off", "minimum wages"],
    icon: Shield,
  },
];

function parseSectionType(raw: string | null): QuotationSectionType {
  const val = (raw || "").toLowerCase();
  if (val === "per-day" || val === "security-guard" || val === "monthly") {
    return val;
  }
  return "monthly";
}

function AdminQuotationsWorkspace() {
  const { status, user, logout } = useAuth();
  const [activeType, setActiveType] = useState<QuotationSectionType>("monthly");
  const [quotationsMenuOpen, setQuotationsMenuOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Security guard state for Back-button interception & logout modal
  const [logoutModalReason, setLogoutModalReason] = useState<"back" | "manual" | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const isExitingRef = useRef(false);

  // Sync initial activeType from URL query (?type=per-day / ?type=security-guard / ?type=monthly)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setActiveType(parseSectionType(params.get("type")));
  }, []);

  // Close global quick-search dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Browser Back-button security trap while logged in on /admin
  useEffect(() => {
    if (status !== "authenticated" || typeof window === "undefined") return;
    isExitingRef.current = false;

    const currentUrl = window.location.href;
    window.history.replaceState({ adminBase: true }, "", currentUrl);
    window.history.pushState({ adminGuard: true }, "", currentUrl);

    const handlePopState = () => {
      if (isExitingRef.current) return;
      // Keep user locked on /admin and show the Ant Design Logout confirmation modal
      window.history.pushState({ adminGuard: true }, "", window.location.href);
      setLogoutModalReason("back");
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [status]);

  const selectQuotationType = (type: QuotationSectionType) => {
    setActiveType(type);
    setMobileDrawerOpen(false);
    setSearchOpen(false);
    if (typeof window !== "undefined") {
      // replaceState keeps the Back-button history guard intact without pushing extra entries
      const url = new URL(window.location.href);
      url.searchParams.set("type", type);
      window.history.replaceState({ adminGuard: true }, "", url.toString());
    }
  };

  const handleConfirmLogoutToPublic = async () => {
    setLoggingOut(true);
    isExitingRef.current = true;
    try {
      await logout();
    } finally {
      if (typeof window !== "undefined") {
        window.location.replace("/");
      }
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return QUOTATION_SECTIONS.filter(
      (sec) =>
        sec.label.toLowerCase().includes(q) ||
        sec.description.toLowerCase().includes(q) ||
        sec.keywords.some((k) => k.includes(q) || q.includes(k)),
    );
  }, [searchQuery]);

  if (status !== "authenticated") {
    return <AdminLoginScreen />;
  }

  const currentMeta =
    QUOTATION_SECTIONS.find((s) => s.id === activeType) ?? QUOTATION_SECTIONS[0]!;

  const displayName = user?.name || "Administrator";
  const displayEmail = user?.email || "";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "A";

  const renderSidebarBody = (compact: boolean) => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Sidebar Brand Header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-3">
        <button
          type="button"
          onClick={() => selectQuotationType("monthly")}
          className="cursor-pointer text-left outline-none"
        >
          <AcsLogo compact={compact} />
        </button>
        {mobileDrawerOpen && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close navigation drawer"
            onClick={() => setMobileDrawerOpen(false)}
            className="lg:hidden"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      {/* Sidebar Nav Links */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3">
        <div className="space-y-1.5">
          {!compact && (
            <p className="px-2 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
              FINANCE
            </p>
          )}

          <div>
            <button
              type="button"
              aria-expanded={quotationsMenuOpen}
              onClick={() => {
                if (compact) {
                  setSidebarCollapsed(false);
                  setQuotationsMenuOpen(true);
                } else {
                  setQuotationsMenuOpen((prev) => !prev);
                }
              }}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-lg bg-brand-accent-soft px-2.5 py-2 text-sm font-semibold text-primary transition-colors",
                compact && "justify-center px-0",
              )}
              title="Quotations"
            >
              <span className="flex min-w-0 items-center gap-2">
                <ScrollText className="size-4 shrink-0" />
                {!compact && <span className="truncate">Quotations</span>}
              </span>
              {!compact &&
                (quotationsMenuOpen ? (
                  <ChevronDown className="size-3.5 shrink-0 opacity-70" />
                ) : (
                  <ChevronRight className="size-3.5 shrink-0 opacity-70" />
                ))}
            </button>

            {!compact && quotationsMenuOpen && (
              <ul className="mt-1.5 ml-3.5 space-y-1 border-l border-sidebar-border pl-2.5">
                {QUOTATION_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isSubActive = activeType === sec.id;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => selectQuotationType(sec.id)}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors",
                          isSubActive
                            ? "bg-brand-accent-soft font-semibold text-primary"
                            : "font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <Icon className="size-3.5 shrink-0" />
                        <span className="leading-snug">{sec.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-sidebar-border p-2.5">
        <button
          type="button"
          onClick={() => {
            setMobileDrawerOpen(false);
            setLogoutModalReason("manual");
          }}
          className={cn(
            "flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger-soft hover:text-danger",
            compact && "justify-center px-0",
          )}
          title="Logout & Return to Public Site"
        >
          <LogOut className="size-4 shrink-0" />
          {!compact && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1C4475",
          borderRadius: 10,
        },
      }}
    >
      <div className="flex min-h-screen w-full bg-background text-foreground">
        {/* Desktop Persistent Sidebar */}
        <aside
          data-testid="admin-sidebar"
          className={cn(
            "sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border bg-sidebar transition-all duration-200 lg:block",
            sidebarCollapsed ? "w-16" : "w-64",
          )}
        >
          {renderSidebarBody(sidebarCollapsed)}
        </aside>

        {/* Mobile Drawer Overlay */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-sidebar-border bg-sidebar shadow-xl">
              {renderSidebarBody(false)}
            </aside>
          </div>
        )}

        {/* Right Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Toggle mobile menu"
                onClick={() => setMobileDrawerOpen(true)}
                className="shrink-0 lg:hidden"
              >
                <Menu className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => setSidebarCollapsed((prev) => !prev)}
                className="hidden shrink-0 lg:inline-flex"
              >
                <PanelLeft className="size-4" />
              </Button>

              <div className="min-w-0">
                <div className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:flex">
                  <span>Operate Services</span>
                  <span>/</span>
                  <span>Finance</span>
                  <span>/</span>
                  <span className="font-medium text-foreground">Quotations</span>
                </div>
                <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
                  {currentMeta.label}
                </h1>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
              {/* Header Search for Quotation Types */}
              <div
                ref={searchContainerRef}
                className="relative hidden w-full max-w-[240px] sm:block lg:max-w-xs"
              >
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    aria-label="Search quotation builders"
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    placeholder="Search Monthly, Per Day, Guard..."
                    className="h-9 w-full rounded-lg bg-background pr-8 pl-8 text-xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setSearchQuery("");
                        setSearchOpen(false);
                      }}
                      className="absolute right-2 rounded p-0.5 text-muted-foreground hover:text-foreground"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>

                {searchOpen && searchQuery.trim().length > 0 && (
                  <div
                    role="listbox"
                    className="absolute top-11 right-0 z-30 w-full min-w-[260px] rounded-xl border bg-card p-1.5 shadow-lg"
                  >
                    {searchResults.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-muted-foreground">
                        No matching quotation format found.
                      </p>
                    ) : (
                      searchResults.map((hit) => (
                        <button
                          key={hit.id}
                          type="button"
                          onClick={() => selectQuotationType(hit.id)}
                          className="flex w-full cursor-pointer flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-secondary"
                        >
                          <span className="text-xs font-semibold text-foreground">
                            {hit.label}
                          </span>
                          <span className="line-clamp-1 text-[11px] text-muted-foreground">
                            {hit.description}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Admin User Chip */}
              <div className="flex shrink-0 items-center gap-2.5 rounded-lg px-2 py-1">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {initials}
                </div>
                <div className="hidden text-left leading-tight md:block">
                  <p className="text-xs font-semibold text-foreground">{displayName}</p>
                  {displayEmail && (
                    <p className="text-[11px] text-muted-foreground">{displayEmail}</p>
                  )}
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setLogoutModalReason("manual")}
                className="gap-1.5"
              >
                <LogOut className="size-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-5 p-4 sm:p-6">
            {/* Dedicated Section Header + Quick Section Switcher synced with Sidebar Dropdown */}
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
                      onClick={() => selectQuotationType(sec.id)}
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

            {/* Render completely separate builder section per selected Quotation option */}
            {activeType === "monthly" ? (
              <MonthlyQuotationBuilder key="monthly" />
            ) : activeType === "per-day" ? (
              <BreakdownQuotationBuilder key="per-day" variant="PER_DAY" />
            ) : (
              <BreakdownQuotationBuilder key="security-guard" variant="SECURITY_GUARD" />
            )}
          </main>
        </div>
      </div>

      {/* Ant Design Modal for Browser Back Guard & Logout Redirection */}
      <Modal
        open={logoutModalReason !== null}
        centered
        maskClosable={false}
        closable={!loggingOut}
        onCancel={() => {
          if (!loggingOut) setLogoutModalReason(null);
        }}
        onOk={() => void handleConfirmLogoutToPublic()}
        okText={loggingOut ? "Logging Out..." : "Logout & Go to Public Page"}
        cancelText={logoutModalReason === "back" ? "Stay in Admin" : "Cancel"}
        okButtonProps={{ danger: true, loading: loggingOut }}
        cancelButtonProps={{ disabled: loggingOut }}
        title={
          <div className="flex items-center gap-2 text-[#1C4475]">
            <ShieldAlert className="size-5 shrink-0 text-[#D92E50]" />
            <span>
              {logoutModalReason === "back"
                ? "Logout Required Before Going Back"
                : "Sign Out of Admin Panel?"}
            </span>
          </div>
        }
      >
        <div className="space-y-2 py-2 text-sm text-slate-600">
          {logoutModalReason === "back" ? (
            <>
              <p>
                Back navigation is restricted while you are signed in to the protected{" "}
                <strong>/admin</strong> panel.
              </p>
              <p>
                To leave the admin panel and go back to the public OperateServices website, please
                confirm <strong>Logout</strong> below. Once logged out, your admin session will be
                closed completely.
              </p>
            </>
          ) : (
            <p>
              You will be signed out of your administrator session and redirected to the public
              OperateServices website.
            </p>
          )}
        </div>
      </Modal>
    </ConfigProvider>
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
