import type { ComponentType, SVGProps } from "react";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  RotateCwIcon,
  XCircleIcon,
  ZapIcon,
} from "@/components/ui/icons";
import type { ActivityEventType, LifecycleEvent } from "@/types/dashboard";

const EVENT_STYLES: Record<
  ActivityEventType,
  { icon: ComponentType<SVGProps<SVGSVGElement>>; badge: string }
> = {
  enqueued: {
    icon: ClockIcon,
    badge: "border-slate-600/50 bg-slate-500/15 text-slate-300",
  },
  started: {
    icon: ZapIcon,
    badge: "border-cyan-500/35 bg-cyan-500/12 text-cyan-300",
  },
  succeeded: {
    icon: CheckCircleIcon,
    badge: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
  },
  failed: {
    icon: XCircleIcon,
    badge: "border-rose-500/35 bg-rose-500/12 text-rose-300",
  },
  retrying: {
    icon: RotateCwIcon,
    badge: "border-amber-500/35 bg-amber-500/12 text-amber-300",
  },
  worker_offline: {
    icon: AlertTriangleIcon,
    badge: "border-rose-500/40 bg-rose-500/15 text-rose-300",
  },
};

interface RecentActivityProps {
  events: LifecycleEvent[];
}

export function RecentActivity({ events }: RecentActivityProps) {
  return (
    <section
      aria-labelledby="recent-activity-heading"
      className="tf-card rounded-xl p-5"
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="recent-activity-heading"
              className="text-sm font-semibold tracking-tight text-slate-100"
            >
              Recent Activity
            </h2>
            <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Mock log
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Example task lifecycle transitions (UTC timestamps)
          </p>
        </div>
      </div>

      {events.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-800 py-8 text-center text-xs text-slate-500">
          No mock lifecycle events match your current filter.
        </p>
      ) : (
        <ol className="relative space-y-4 before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
          {events.map((event) => {
            const style = EVENT_STYLES[event.type];
            const Icon = style.icon;
            return (
              <li key={event.id} className="relative flex gap-3">
                <div
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${style.badge}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-slate-200">{event.title}</p>
                    <time className="shrink-0 font-mono text-[10px] text-slate-500 tabular-nums">
                      {event.timestamp}
                    </time>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                    {event.detail}
                  </p>
                  {event.taskId && (
                    <span className="mt-1 inline-block rounded border border-slate-800 bg-slate-900/80 px-1.5 py-0.5 font-mono text-[10px] text-violet-300">
                      {event.taskId}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
