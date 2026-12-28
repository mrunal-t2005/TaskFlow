"use client";

import type { ComponentType, SVGProps } from "react";
import {
  ActivityIcon,
  CalendarClockIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  ListChecksIcon,
  ServerIcon,
  SettingsIcon,
  TaskFlowMark,
  XIcon,
} from "@/components/ui/icons";
import type { NavItem, NavSection } from "@/types/dashboard";

const NAV_ICONS: Record<NavSection, ComponentType<SVGProps<SVGSVGElement>>> = {
  overview: LayoutGridIcon,
  tasks: ListChecksIcon,
  schedules: CalendarClockIcon,
  workers: ServerIcon,
  events: ActivityIcon,
  settings: SettingsIcon,
};

interface SidebarProps {
  items: NavItem[];
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({
  items,
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  showCloseButton,
  onCloseMobile,
}: {
  items: NavItem[];
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  showCloseButton?: boolean;
  onCloseMobile?: () => void;
}) {
  return (
    <div className="flex h-full flex-col bg-[#0b101d] border-r border-slate-800/80">
      {/* Brand Header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-slate-800/80 ${
          collapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <TaskFlowMark className="h-8 w-8 shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-semibold tracking-tight text-slate-100">
                  TaskFlow
                </span>
                <span className="rounded border border-violet-500/30 bg-violet-500/10 px-1 py-0 text-[10px] font-mono text-violet-300">
                  v0.1
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-500">Orchestration Console</p>
            </div>
          )}
        </div>

        {showCloseButton && onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-slate-700 hover:bg-slate-800/60 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500"
          >
            <XIcon className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Navigation */}
      <nav aria-label="Primary navigation" className="flex-1 overflow-y-auto px-3 py-4">
        {!collapsed && (
          <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            Platform
          </p>
        )}
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = NAV_ICONS[item.id];
            const isActive = item.id === activeSection;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center rounded-lg text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-violet-500 ${
                    collapsed ? "justify-center p-2.5" : "gap-2.5 px-2.5 py-2"
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-violet-500/18 to-cyan-500/10 text-slate-50 border border-violet-500/30 shadow-[0_0_20px_-10px_rgba(139,92,246,0.65)]"
                      : "border border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-gradient-to-b from-violet-400 to-cyan-400"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-violet-300" : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  />
                  {!collapsed && (
                    <>
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`ml-auto rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                            isActive
                              ? "bg-violet-500/20 text-violet-200"
                              : "bg-slate-800/80 text-slate-400"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Environment footer + collapse control */}
      <div className="shrink-0 border-t border-slate-800/80 p-3 space-y-2.5">
        {!collapsed ? (
          <div className="rounded-lg border border-slate-800/90 bg-slate-900/60 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400/90" aria-hidden="true" />
              <span className="text-xs font-medium text-slate-200">Mock Environment</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              UI preview only. No backend API or worker cluster connected.
            </p>
          </div>
        ) : (
          <div
            className="flex justify-center py-1"
            title="Mock Environment — UI preview only"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" aria-hidden="true" />
          </div>
        )}

        {!showCloseButton && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`hidden lg:flex w-full items-center rounded-lg border border-slate-800/80 px-2.5 py-1.5 text-xs text-slate-400 transition hover:border-slate-700 hover:bg-slate-800/50 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500 ${
              collapsed ? "justify-center" : "justify-between"
            }`}
          >
            {!collapsed && <span>Collapse</span>}
            {collapsed ? (
              <ChevronRightIcon className="h-4 w-4" />
            ) : (
              <ChevronLeftIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export function Sidebar({
  items,
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-[width] duration-200 ease-out ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent
            items={items}
            activeSection={activeSection}
            onSelectSection={onSelectSection}
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
          />
        </div>
      </aside>

      {/* Mobile / tablet drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation drawer">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64 max-w-[82vw] h-full shadow-2xl">
            <SidebarContent
              items={items}
              activeSection={activeSection}
              onSelectSection={(section) => {
                onSelectSection(section);
                onCloseMobile();
              }}
              collapsed={false}
              onToggleCollapse={onToggleCollapse}
              showCloseButton
              onCloseMobile={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}
