import type { ComponentType, SVGProps } from "react";
import {
  CheckCircleIcon,
  LayersIcon,
  XCircleIcon,
  ZapIcon,
} from "@/components/ui/icons";
import type { MetricCardData } from "@/types/dashboard";

const METRIC_VISUALS: Record<
  MetricCardData["id"],
  {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    iconBg: string;
    iconColor: string;
    glowLine: string;
  }
> = {
  total: {
    icon: LayersIcon,
    iconBg: "bg-violet-500/12 border-violet-500/25",
    iconColor: "text-violet-300",
    glowLine: "from-violet-500/50 via-violet-500/10 to-transparent",
  },
  running: {
    icon: ZapIcon,
    iconBg: "bg-cyan-500/12 border-cyan-500/25",
    iconColor: "text-cyan-300",
    glowLine: "from-cyan-500/50 via-cyan-500/10 to-transparent",
  },
  succeeded: {
    icon: CheckCircleIcon,
    iconBg: "bg-emerald-500/12 border-emerald-500/25",
    iconColor: "text-emerald-300",
    glowLine: "from-emerald-500/50 via-emerald-500/10 to-transparent",
  },
  failed: {
    icon: XCircleIcon,
    iconBg: "bg-rose-500/12 border-rose-500/25",
    iconColor: "text-rose-300",
    glowLine: "from-rose-500/50 via-rose-500/10 to-transparent",
  },
};

const DELTA_CLASSES: Record<MetricCardData["deltaTone"], string> = {
  positive: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
  negative: "text-rose-300 bg-rose-500/10 border-rose-500/25",
  info: "text-cyan-300 bg-cyan-500/10 border-cyan-500/25",
  neutral: "text-violet-300 bg-violet-500/10 border-violet-500/25",
};

interface OverviewMetricsProps {
  metrics: MetricCardData[];
}

export function OverviewMetrics({ metrics }: OverviewMetricsProps) {
  return (
    <section aria-labelledby="overview-metrics-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="overview-metrics-heading"
          className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-400"
        >
          Overview Metrics
        </h2>
        <span className="text-[11px] font-mono text-slate-500">
          Illustrative mock figures
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const visual = METRIC_VISUALS[metric.id];
          const Icon = visual.icon;
          return (
            <article
              key={metric.id}
              className="tf-card tf-card-interactive relative overflow-hidden rounded-xl p-5"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${visual.glowLine}`}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${visual.iconBg}`}
                >
                  <Icon className={`h-4 w-4 ${visual.iconColor}`} />
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums ${DELTA_CLASSES[metric.deltaTone]}`}
                >
                  {metric.delta}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-400">{metric.label}</p>
                <p className="mt-1 font-mono text-3xl font-semibold tracking-tight text-slate-50 tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs text-slate-500">{metric.secondary}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
