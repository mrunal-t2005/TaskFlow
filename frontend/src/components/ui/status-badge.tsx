import type { TaskPriority, TaskStatus, WorkerStatus } from "@/types/dashboard";

const TASK_STATUS_STYLES: Record<
  TaskStatus,
  { label: string; dot: string; classes: string }
> = {
  queued: {
    label: "Queued",
    dot: "bg-slate-400",
    classes: "bg-slate-500/10 text-slate-300 border-slate-500/25",
  },
  running: {
    label: "Running",
    dot: "bg-cyan-400",
    classes: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  },
  succeeded: {
    label: "Succeeded",
    dot: "bg-emerald-400",
    classes: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  },
  failed: {
    label: "Failed",
    dot: "bg-rose-400",
    classes: "bg-rose-500/10 text-rose-300 border-rose-500/30",
  },
  retrying: {
    label: "Retrying",
    dot: "bg-amber-400",
    classes: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  },
};

const PRIORITY_STYLES: Record<TaskPriority, { label: string; classes: string }> = {
  low: {
    label: "Low",
    classes: "text-slate-400 bg-slate-500/10 border-slate-500/20",
  },
  normal: {
    label: "Normal",
    classes: "text-slate-300 bg-slate-400/10 border-slate-400/20",
  },
  high: {
    label: "High",
    classes: "text-violet-300 bg-violet-500/12 border-violet-500/30",
  },
  critical: {
    label: "Critical",
    classes: "text-rose-300 bg-rose-500/12 border-rose-500/30",
  },
};

const WORKER_STATUS_STYLES: Record<
  WorkerStatus,
  { label: string; dot: string; classes: string }
> = {
  online: {
    label: "Online",
    dot: "bg-emerald-400",
    classes: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  },
  offline: {
    label: "Offline",
    dot: "bg-rose-400",
    classes: "bg-rose-500/10 text-rose-300 border-rose-500/25",
  },
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const style = TASK_STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${style.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const style = PRIORITY_STYLES[priority];
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${style.classes}`}
    >
      {style.label}
    </span>
  );
}

export function WorkerStatusBadge({ status }: { status: WorkerStatus }) {
  const style = WORKER_STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${style.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </span>
  );
}
