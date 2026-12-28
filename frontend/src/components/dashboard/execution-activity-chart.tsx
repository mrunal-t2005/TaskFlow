"use client";

import { useMemo, useState } from "react";
import type { ActivityRange, ExecutionActivityPoint } from "@/types/dashboard";

interface ExecutionActivityChartProps {
  data: Record<ActivityRange, ExecutionActivityPoint[]>;
}

type SeriesKey = "succeeded" | "running" | "failed";

const SERIES_CONFIG: Record<
  SeriesKey,
  { label: string; stroke: string; dot: string; gradientId: string }
> = {
  succeeded: {
    label: "Succeeded",
    stroke: "#8b5cf6",
    dot: "bg-violet-400",
    gradientId: "tf-area-succeeded",
  },
  running: {
    label: "Running",
    stroke: "#06b6d4",
    dot: "bg-cyan-400",
    gradientId: "tf-area-running",
  },
  failed: {
    label: "Failed",
    stroke: "#f43f5e",
    dot: "bg-rose-400",
    gradientId: "tf-area-failed",
  },
};

const SVG_WIDTH = 720;
const SVG_HEIGHT = 250;
const PADDING = { top: 20, right: 18, bottom: 32, left: 46 };
const PLOT_WIDTH = SVG_WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = SVG_HEIGHT - PADDING.top - PADDING.bottom;

function buildSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    path += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return path;
}

function buildAreaPath(points: Array<{ x: number; y: number }>, baselineY: number): string {
  if (points.length === 0) return "";
  const line = buildSmoothPath(points);
  const last = points[points.length - 1];
  const first = points[0];
  return `${line} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}

export function ExecutionActivityChart({ data }: ExecutionActivityChartProps) {
  const [range, setRange] = useState<ActivityRange>("24h");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>({
    succeeded: true,
    running: true,
    failed: true,
  });

  const points = data[range];

  const { maxY, ticks, seriesCoords, xPositions } = useMemo(() => {
    const activeKeys = (Object.keys(visibleSeries) as SeriesKey[]).filter(
      (key) => visibleSeries[key],
    );

    let peak = 10;
    for (const point of points) {
      for (const key of activeKeys) {
        if (point[key] > peak) peak = point[key];
      }
    }

    // Round peak up to a clean tick multiple
    const step = peak > 1000 ? 500 : peak > 400 ? 200 : peak > 100 ? 50 : 20;
    const roundedMax = Math.ceil((peak * 1.1) / step) * step;
    const tickValues = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(roundedMax * ratio));

    const xs = points.map((_, idx) =>
      points.length === 1
        ? PADDING.left + PLOT_WIDTH / 2
        : PADDING.left + (idx / (points.length - 1)) * PLOT_WIDTH,
    );

    const toY = (val: number) => PADDING.top + PLOT_HEIGHT - (val / roundedMax) * PLOT_HEIGHT;

    const coords: Record<SeriesKey, Array<{ x: number; y: number }>> = {
      succeeded: points.map((p, i) => ({ x: xs[i], y: toY(p.succeeded) })),
      running: points.map((p, i) => ({ x: xs[i], y: toY(p.running) })),
      failed: points.map((p, i) => ({ x: xs[i], y: toY(p.failed) })),
    };

    return { maxY: roundedMax, ticks: tickValues, seriesCoords: coords, xPositions: xs };
  }, [points, visibleSeries]);

  const baselineY = PADDING.top + PLOT_HEIGHT;
  const hoveredPoint = activeIndex !== null ? points[activeIndex] : null;
  const hoveredX = activeIndex !== null ? xPositions[activeIndex] : null;

  function toggleSeries(key: SeriesKey) {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Always keep at least one series visible
      if (!next.succeeded && !next.running && !next.failed) {
        return prev;
      }
      return next;
    });
  }

  const totalSucceeded = points.reduce((sum, p) => sum + p.succeeded, 0);
  const totalFailed = points.reduce((sum, p) => sum + p.failed, 0);
  const avgRunning = Math.round(
    points.reduce((sum, p) => sum + p.running, 0) / Math.max(points.length, 1),
  );

  return (
    <section
      aria-labelledby="execution-activity-heading"
      className="tf-card rounded-xl p-5"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="execution-activity-heading"
              className="text-sm font-semibold tracking-tight text-slate-100"
            >
              Execution Activity
            </h2>
            <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Mock data
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Simulated task outcomes over the selected window ({range === "24h" ? "last 24 hours" : "last 7 days"})
          </p>
        </div>

        {/* Range Switcher */}
        <div
          role="group"
          aria-label="Activity time range"
          className="inline-flex self-start rounded-lg border border-slate-800 bg-slate-950/70 p-0.5"
        >
          {(["24h", "7d"] as ActivityRange[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setRange(option);
                setActiveIndex(null);
              }}
              aria-pressed={range === option}
              className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-violet-500 ${
                range === option
                  ? "bg-violet-500/20 text-violet-200 border border-violet-500/35"
                  : "border border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Series Summary & Toggles */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {(Object.keys(SERIES_CONFIG) as SeriesKey[]).map((key) => {
          const cfg = SERIES_CONFIG[key];
          const enabled = visibleSeries[key];
          const summaryValue =
            key === "succeeded"
              ? `${totalSucceeded.toLocaleString()} total`
              : key === "running"
                ? `${avgRunning} avg`
                : `${totalFailed.toLocaleString()} total`;
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleSeries(key)}
              aria-pressed={enabled}
              className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition focus-visible:outline-2 focus-visible:outline-violet-500 ${
                enabled
                  ? "border-slate-700/90 bg-slate-900/70 text-slate-200"
                  : "border-slate-800/70 bg-transparent text-slate-500 opacity-60 hover:opacity-90"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${cfg.dot}`} aria-hidden="true" />
              <span className="font-medium">{cfg.label}</span>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                {summaryValue}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Interactive SVG Chart */}
      <div className="relative mt-4 w-full">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`Simulated execution activity chart showing succeeded, running, and failed tasks over ${range}`}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <defs>
            <linearGradient id="tf-area-succeeded" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="tf-area-running" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="tf-area-failed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal gridlines + Y ticks */}
          {ticks.map((tick) => {
            const y = PADDING.top + PLOT_HEIGHT - (tick / maxY) * PLOT_HEIGHT;
            return (
              <g key={tick}>
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={SVG_WIDTH - PADDING.right}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray={tick === 0 ? undefined : "3 4"}
                  strokeWidth={1}
                />
                <text
                  x={PADDING.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Area & Line Series */}
          {(["succeeded", "running", "failed"] as SeriesKey[]).map((key) => {
            if (!visibleSeries[key]) return null;
            const cfg = SERIES_CONFIG[key];
            const coords = seriesCoords[key];
            return (
              <g key={key}>
                <path d={buildAreaPath(coords, baselineY)} fill={`url(#${cfg.gradientId})`} />
                <path
                  d={buildSmoothPath(coords)}
                  fill="none"
                  stroke={cfg.stroke}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* Active vertical crosshair + markers */}
          {hoveredX !== null && activeIndex !== null && (
            <g>
              <line
                x1={hoveredX}
                y1={PADDING.top}
                x2={hoveredX}
                y2={baselineY}
                stroke="#475569"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              {(["succeeded", "running", "failed"] as SeriesKey[]).map((key) => {
                if (!visibleSeries[key]) return null;
                const pt = seriesCoords[key][activeIndex];
                return (
                  <circle
                    key={key}
                    cx={pt.x}
                    cy={pt.y}
                    r={4}
                    fill="#0f1526"
                    stroke={SERIES_CONFIG[key].stroke}
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          )}

          {/* X-axis labels */}
          {points.map((point, idx) => (
            <text
              key={point.label}
              x={xPositions[idx]}
              y={SVG_HEIGHT - 8}
              textAnchor="middle"
              className={`font-mono text-[10px] ${
                activeIndex === idx ? "fill-slate-200 font-medium" : "fill-slate-500"
              }`}
            >
              {point.label}
            </text>
          ))}

          {/* Interactive hover/focus hit bands */}
          {points.map((point, idx) => {
            const bandWidth = PLOT_WIDTH / Math.max(points.length - 1, 1);
            const x = xPositions[idx] - bandWidth / 2;
            return (
              <rect
                key={`hit-${point.label}`}
                x={Math.max(PADDING.left - 8, x)}
                y={PADDING.top}
                width={bandWidth}
                height={PLOT_HEIGHT + 24}
                fill="transparent"
                tabIndex={0}
                aria-label={`${point.label}: ${point.succeeded} succeeded, ${point.running} running, ${point.failed} failed (mock)`}
                className="cursor-crosshair outline-none"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
              />
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredPoint && hoveredX !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 w-44 rounded-lg border border-slate-700/90 bg-[#0b101d]/95 p-2.5 shadow-xl backdrop-blur-sm"
            style={{
              left: `clamp(0.5rem, calc(${(hoveredX / SVG_WIDTH) * 100}% - 5.5rem), calc(100% - 11.5rem))`,
            }}
          >
            <p className="border-b border-slate-800 pb-1 font-mono text-[11px] font-medium text-slate-200">
              {hoveredPoint.label} · mock
            </p>
            <dl className="mt-1.5 space-y-1 text-[11px]">
              {(["succeeded", "running", "failed"] as SeriesKey[]).map((key) => {
                if (!visibleSeries[key]) return null;
                return (
                  <div key={key} className="flex items-center justify-between">
                    <dt className="flex items-center gap-1.5 text-slate-400">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${SERIES_CONFIG[key].dot}`}
                        aria-hidden="true"
                      />
                      {SERIES_CONFIG[key].label}
                    </dt>
                    <dd className="font-mono font-medium text-slate-100 tabular-nums">
                      {hoveredPoint[key].toLocaleString()}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
