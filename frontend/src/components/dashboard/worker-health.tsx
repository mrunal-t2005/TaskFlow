import { CpuIcon, HardDriveIcon, ServerIcon } from "@/components/ui/icons";
import { WorkerStatusBadge } from "@/components/ui/status-badge";
import type { WorkerNode } from "@/types/dashboard";

interface WorkerHealthProps {
  workers: WorkerNode[];
  expanded?: boolean;
}

function getUtilizationBarColor(percent: number): string {
  if (percent >= 75) return "bg-amber-400";
  if (percent >= 55) return "bg-violet-400";
  return "bg-cyan-400";
}

export function WorkerHealth({ workers, expanded = false }: WorkerHealthProps) {
  const onlineCount = workers.filter((w) => w.status === "online").length;

  return (
    <section
      aria-labelledby="worker-health-heading"
      className="tf-card rounded-xl p-5"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="worker-health-heading"
              className="text-sm font-semibold tracking-tight text-slate-100"
            >
              Worker Health
            </h2>
            <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Simulated
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {onlineCount}/{workers.length} mock nodes online · demonstration metrics only
          </p>
        </div>
      </div>

      <div
        className={`grid gap-3 ${
          expanded ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {workers.map((worker) => {
          const isOnline = worker.status === "online";
          return (
            <article
              key={worker.id}
              className={`rounded-lg border p-3.5 transition ${
                isOnline
                  ? "border-slate-800/90 bg-slate-900/55 hover:border-slate-700"
                  : "border-rose-500/20 bg-rose-950/10 hover:border-rose-500/35"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                      isOnline
                        ? "border-slate-700/80 bg-slate-800/70 text-cyan-300"
                        : "border-rose-500/25 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    <ServerIcon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-semibold text-slate-100">
                      {worker.name}
                    </h3>
                    <p className="truncate font-mono text-[11px] text-slate-500">
                      {worker.id} · {worker.region}
                    </p>
                  </div>
                </div>
                <WorkerStatusBadge status={worker.status} />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-800/70 pt-2.5 text-[11px]">
                <div>
                  <span className="text-slate-500">Active tasks</span>
                  <p className="mt-0.5 font-mono font-medium text-slate-200 tabular-nums">
                    {worker.activeTasks} / {worker.concurrencyLimit}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-slate-500">Queues</span>
                  <p className="mt-0.5 truncate font-mono text-slate-300">{worker.queue}</p>
                </div>
              </div>

              {/* CPU & Memory indicators */}
              <div className="mt-3 space-y-2">
                <div>
                  <div className="mb-1 flex items-center justify-between text-[10px]">
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <CpuIcon className="h-3 w-3" />
                      CPU
                    </span>
                    <span className="font-mono text-slate-300 tabular-nums">
                      {isOnline ? `${worker.cpuPercent}%` : "—"}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${
                        isOnline ? getUtilizationBarColor(worker.cpuPercent) : "bg-slate-700"
                      }`}
                      style={{ width: `${isOnline ? worker.cpuPercent : 0}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[10px]">
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <HardDriveIcon className="h-3 w-3" />
                      Memory
                    </span>
                    <span className="font-mono text-slate-300 tabular-nums">
                      {isOnline ? `${worker.memoryPercent}%` : "—"}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${
                        isOnline ? getUtilizationBarColor(worker.memoryPercent) : "bg-slate-700"
                      }`}
                      style={{ width: `${isOnline ? worker.memoryPercent : 0}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-[10px] font-mono text-slate-500">
                Last seen: {worker.lastHeartbeat}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
