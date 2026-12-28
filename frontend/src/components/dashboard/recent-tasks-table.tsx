"use client";

import { useEffect, useRef, useState } from "react";
import {
  CopyIcon,
  EyeIcon,
  MoreHorizontalIcon,
  XIcon,
} from "@/components/ui/icons";
import { PriorityBadge, TaskStatusBadge } from "@/components/ui/status-badge";
import type { TaskRecord, TaskStatus } from "@/types/dashboard";

interface RecentTasksTableProps {
  tasks: TaskRecord[];
  searchQuery: string;
}

type StatusFilter = "all" | TaskStatus;

const STATUS_FILTERS: Array<{ value: StatusFilter; label: string }> = [
  { value: "all", label: "All" },
  { value: "running", label: "Running" },
  { value: "queued", label: "Queued" },
  { value: "succeeded", label: "Succeeded" },
  { value: "retrying", label: "Retrying" },
  { value: "failed", label: "Failed" },
];

export function RecentTasksTable({ tasks, searchQuery }: RecentTasksTableProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [inspectedTask, setInspectedTask] = useState<TaskRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenuId && !inspectedTask) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuId(null);
        setInspectedTask(null);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        openMenuId &&
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openMenuId, inspectedTask]);

  async function handleCopyId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; fail quietly.
    }
    setOpenMenuId(null);
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTasks = tasks.filter((task) => {
    if (statusFilter !== "all" && task.status !== statusFilter) return false;
    if (!normalizedQuery) return true;
    return (
      task.id.toLowerCase().includes(normalizedQuery) ||
      task.name.toLowerCase().includes(normalizedQuery) ||
      task.queue.toLowerCase().includes(normalizedQuery) ||
      task.status.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section
      aria-labelledby="recent-tasks-heading"
      className="tf-card rounded-xl"
    >
      {/* Header & Filter Pills */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="recent-tasks-heading"
              className="text-sm font-semibold tracking-tight text-slate-100"
            >
              Recent Tasks
            </h2>
            <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              {filteredTasks.length} of {tasks.length} mock
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Representative queued, running, succeeded, retrying, and failed tasks
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter tasks by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setStatusFilter(filter.value)}
                aria-pressed={active}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition focus-visible:outline-2 focus-visible:outline-violet-500 ${
                  active
                    ? "border-violet-500/40 bg-violet-500/18 text-violet-200"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto" ref={menuContainerRef}>
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800/80 bg-slate-950/35 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
              <th scope="col" className="px-5 py-3">
                Task ID
              </th>
              <th scope="col" className="px-4 py-3">
                Task Name
              </th>
              <th scope="col" className="px-4 py-3">
                Status
              </th>
              <th scope="col" className="px-4 py-3">
                Priority
              </th>
              <th scope="col" className="px-4 py-3">
                Created At
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Duration
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                <span className="sr-only">Actions</span>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-xs text-slate-500">
                  No mock tasks match the current status filter or search query.
                </td>
              </tr>
            ) : (
              filteredTasks.map((task, index) => {
                const isMenuOpen = openMenuId === task.id;
                const openUpward =
                  filteredTasks.length > 3 && index >= filteredTasks.length - 2;
                return (
                  <tr
                    key={task.id}
                    className="group transition-colors hover:bg-slate-800/35"
                  >
                    <td className="px-5 py-3.5 font-mono text-[11px] text-violet-300 whitespace-nowrap">
                      <span>{task.id}</span>
                      {copiedId === task.id && (
                        <span className="ml-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
                          Copied
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-mono text-[12px] font-medium text-slate-200">
                        {task.name}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        queue: <span className="font-mono text-slate-400">{task.queue}</span>
                        {task.attempts > 1 ? ` · attempt ${task.attempts}` : ""}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <TaskStatusBadge status={task.status} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-slate-400 tabular-nums whitespace-nowrap">
                      {task.createdAt}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-[11px] text-slate-300 tabular-nums whitespace-nowrap">
                      {task.duration}
                    </td>
                    <td className="relative px-5 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setOpenMenuId(isMenuOpen ? null : task.id)}
                        aria-expanded={isMenuOpen}
                        aria-haspopup="menu"
                        aria-label={`Actions for ${task.id}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-transparent text-slate-400 transition hover:border-slate-700 hover:bg-slate-800/80 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500"
                      >
                        <MoreHorizontalIcon className="h-4 w-4" />
                      </button>

                      {isMenuOpen && (
                        <div
                          role="menu"
                          aria-label={`Task ${task.id} menu`}
                          className={`absolute right-5 z-20 w-48 rounded-lg border border-slate-700/90 bg-[#0f1526] p-1 text-left shadow-2xl ${
                            openUpward ? "bottom-11" : "top-11"
                          }`}
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setInspectedTask(task);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-violet-500"
                          >
                            <EyeIcon className="h-3.5 w-3.5 text-cyan-300" />
                            Inspect mock details
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => void handleCopyId(task.id)}
                            className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-violet-500"
                          >
                            <CopyIcon className="h-3.5 w-3.5 text-slate-400" />
                            Copy Task ID
                          </button>
                          <div className="my-1 border-t border-slate-800" />
                          <button
                            type="button"
                            role="menuitem"
                            disabled
                            className="flex w-full cursor-not-allowed items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-slate-600"
                          >
                            <span>Retry task</span>
                            <span className="text-[10px]">Demo</span>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            disabled
                            className="flex w-full cursor-not-allowed items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-slate-600"
                          >
                            <span>Cancel task</span>
                            <span className="text-[10px]">Demo</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Lightweight Mock Task Details Modal */}
      {inspectedTask && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setInspectedTask(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-700/80 bg-[#0f1526] p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-violet-300">{inspectedTask.id}</p>
                <h3
                  id="task-detail-title"
                  className="mt-0.5 truncate font-mono text-sm font-semibold text-slate-100"
                >
                  {inspectedTask.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedTask(null)}
                aria-label="Close task details"
                className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-slate-700 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-violet-500"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="mt-1">
                  <TaskStatusBadge status={inspectedTask.status} />
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Priority</dt>
                <dd className="mt-1">
                  <PriorityBadge priority={inspectedTask.priority} />
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Queue</dt>
                <dd className="mt-1 font-mono text-slate-200">{inspectedTask.queue}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Worker</dt>
                <dd className="mt-1 font-mono text-slate-200">
                  {inspectedTask.workerId ?? "Unassigned"}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Created At</dt>
                <dd className="mt-1 font-mono text-slate-300 tabular-nums">
                  {inspectedTask.createdAt}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Duration</dt>
                <dd className="mt-1 font-mono text-slate-300 tabular-nums">
                  {inspectedTask.duration}
                </dd>
              </div>
            </dl>

            <p className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/8 px-3 py-2 text-[11px] text-amber-200/90">
              Demonstration record only. Backend task inspection, retries, and cancellation will be wired in a later milestone.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
