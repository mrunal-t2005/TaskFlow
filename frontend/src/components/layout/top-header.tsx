"use client";

import { useEffect, useRef, useState } from "react";
import {
  BellIcon,
  ChevronRightIcon,
  MenuIcon,
  SearchIcon,
  XIcon,
} from "@/components/ui/icons";
import type { MockNotification } from "@/types/dashboard";

interface TopHeaderProps {
  title: string;
  description: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  notifications: MockNotification[];
}

const SEVERITY_DOT: Record<MockNotification["severity"], string> = {
  error: "bg-rose-400",
  warning: "bg-amber-400",
  info: "bg-cyan-400",
};

export function TopHeader({
  title,
  description,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  notifications,
}: TopHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!notificationsOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [notificationsOpen]);

  return (
    <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0b101d]/85 px-4 py-2.5 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left: Mobile toggle + Breadcrumb + Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-slate-700 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500 lg:hidden"
        >
          <MenuIcon className="h-4 w-4" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <span>TaskFlow</span>
            <ChevronRightIcon className="h-3 w-3 shrink-0" />
            <span className="truncate text-slate-400">{title}</span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <h1 className="truncate text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              {title}
            </h1>
            <p className="hidden xl:block truncate text-xs text-slate-500">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Search + Mock status + Notifications + Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Filter tasks or events..."
            aria-label="Filter tasks or events"
            className="h-9 w-52 rounded-lg border border-slate-800 bg-slate-900/80 pl-9 pr-8 text-xs text-slate-200 placeholder:text-slate-500 transition focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/20 lg:w-64"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-violet-500"
            >
              <XIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Clearly labelled mock system status */}
        <div
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200"
          title="Displayed telemetry and statuses are static demonstration data"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
          <span>Mock Status: Demo Data</span>
        </div>

        {/* Notifications popover */}
        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-expanded={notificationsOpen}
            aria-haspopup="menu"
            aria-label="View mock notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-slate-700 hover:bg-slate-800/70 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500"
          >
            <BellIcon className="h-4 w-4" />
            <span
              className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-400"
              aria-hidden="true"
            />
          </button>

          {notificationsOpen && (
            <div
              role="menu"
              aria-label="Demo notifications"
              className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-700/80 bg-[#0f1526] p-3 shadow-2xl"
            >
              <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-semibold text-slate-100">Notifications</span>
                <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
                  Mock
                </span>
              </div>
              <ul className="space-y-2">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${SEVERITY_DOT[item.severity]}`}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-slate-200">{item.title}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-500">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="mt-1 pl-3.5 text-[11px] leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* User Profile area (no auth yet) */}
        <div
          className="flex items-center gap-2.5 rounded-lg border border-slate-800/90 bg-slate-900/60 py-1 pl-1.5 pr-2.5"
          title="Placeholder profile — authentication is not enabled in M1.4.2"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500/80 to-cyan-500/80 text-[11px] font-semibold text-white">
            OP
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-xs font-medium text-slate-200">Operator</p>
            <p className="text-[10px] text-slate-500">Preview User</p>
          </div>
        </div>
      </div>
    </header>
  );
}
