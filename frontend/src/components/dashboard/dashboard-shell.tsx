"use client";

import { useEffect, useState } from "react";
import { ExecutionActivityChart } from "@/components/dashboard/execution-activity-chart";
import { OverviewMetrics } from "@/components/dashboard/overview-metrics";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { RecentTasksTable } from "@/components/dashboard/recent-tasks-table";
import {
  SchedulesSection,
  SettingsSection,
} from "@/components/dashboard/section-preview";
import { WorkerHealth } from "@/components/dashboard/worker-health";
import { Sidebar } from "@/components/layout/sidebar";
import { TopHeader } from "@/components/layout/top-header";
import { InfoIcon, SearchIcon, XIcon } from "@/components/ui/icons";
import {
  EXECUTION_ACTIVITY,
  MOCK_NOTIFICATIONS,
  NAV_ITEMS,
  OVERVIEW_METRICS,
  RECENT_ACTIVITY,
  RECENT_TASKS,
  SCHEDULE_PREVIEWS,
  WORKER_NODES,
} from "@/data/mock-dashboard";
import type { NavSection } from "@/types/dashboard";

export function DashboardShell() {
  const [activeSection, setActiveSection] = useState<NavSection>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEvents = normalizedQuery
    ? RECENT_ACTIVITY.filter(
        (event) =>
          event.title.toLowerCase().includes(normalizedQuery) ||
          event.detail.toLowerCase().includes(normalizedQuery) ||
          (event.taskId?.toLowerCase().includes(normalizedQuery) ?? false),
      )
    : RECENT_ACTIVITY;

  return (
    <div className="flex min-h-screen w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Sidebar
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          title={currentNav.label}
          description={currentNav.description}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          notifications={MOCK_NOTIFICATIONS}
        />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8"
        >
          {/* Mobile search bar */}
          <div className="relative md:hidden">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Filter tasks or events..."
              aria-label="Filter tasks or events"
              className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900/80 pl-9 pr-8 text-xs text-slate-200 placeholder:text-slate-500 focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200"
              >
                <XIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Honest Demonstration Data Notice */}
          <div
            role="note"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-500/20 bg-gradient-to-r from-violet-500/8 via-slate-900/70 to-cyan-500/8 px-4 py-2.5 text-xs text-slate-300"
          >
            <div className="flex items-center gap-2">
              <InfoIcon className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>
                <strong className="font-semibold text-slate-100">Demonstration Mode:</strong>{" "}
                All metrics, execution charts, worker health, tasks, and events use static mock data. No backend services are connected.
              </span>
            </div>
            <span className="rounded border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-400">
              Milestone M1.4.2
            </span>
          </div>

          {/* Active Section View */}
          {activeSection === "overview" && (
            <>
              <OverviewMetrics metrics={OVERVIEW_METRICS} />

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="xl:col-span-8">
                  <ExecutionActivityChart data={EXECUTION_ACTIVITY} />
                </div>
                <div className="xl:col-span-4">
                  <WorkerHealth workers={WORKER_NODES} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="xl:col-span-8">
                  <RecentTasksTable tasks={RECENT_TASKS} searchQuery={searchQuery} />
                </div>
                <div className="xl:col-span-4">
                  <RecentActivity events={filteredEvents} />
                </div>
              </div>
            </>
          )}

          {activeSection === "tasks" && (
            <RecentTasksTable tasks={RECENT_TASKS} searchQuery={searchQuery} />
          )}

          {activeSection === "schedules" && (
            <SchedulesSection schedules={SCHEDULE_PREVIEWS} />
          )}

          {activeSection === "workers" && (
            <WorkerHealth workers={WORKER_NODES} expanded />
          )}

          {activeSection === "events" && <RecentActivity events={filteredEvents} />}

          {activeSection === "settings" && <SettingsSection />}
        </main>

        <footer className="border-t border-slate-800/70 px-4 py-4 text-[11px] text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2">
            <span>TaskFlow Orchestration Console · UI Foundation Preview</span>
            <span className="font-mono text-slate-500">
              Mock data only · Backend API integration pending
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
