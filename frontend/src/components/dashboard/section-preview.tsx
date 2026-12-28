import { CalendarClockIcon, InfoIcon } from "@/components/ui/icons";
import type { SchedulePreview } from "@/types/dashboard";

export function SchedulesSection({ schedules }: { schedules: SchedulePreview[] }) {
  return (
    <section aria-labelledby="schedules-heading" className="tf-card rounded-xl p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="schedules-heading"
              className="text-sm font-semibold tracking-tight text-slate-100"
            >
              Scheduled Triggers
            </h2>
            <span className="rounded border border-slate-700/80 bg-slate-800/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Mock preview
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Example recurring cron definitions (scheduling engine not yet connected)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {schedules.map((schedule) => (
          <article
            key={schedule.id}
            className="rounded-lg border border-slate-800/90 bg-slate-900/55 p-4 transition hover:border-slate-700"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-violet-500/25 bg-violet-500/12 text-violet-300">
                  <CalendarClockIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-mono text-xs font-semibold text-slate-100">
                    {schedule.name}
                  </h3>
                  <p className="font-mono text-[11px] text-cyan-300">{schedule.cron}</p>
                </div>
              </div>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                  schedule.enabled
                    ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                    : "border-slate-700 bg-slate-800/70 text-slate-400"
                }`}
              >
                {schedule.enabled ? "Enabled (mock)" : "Paused (mock)"}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800/70 pt-2.5 text-[11px]">
              <div>
                <dt className="text-slate-500">Queue</dt>
                <dd className="mt-0.5 font-mono text-slate-300">{schedule.queue}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Next example run</dt>
                <dd className="mt-0.5 font-mono text-slate-300 tabular-nums">
                  {schedule.nextRun}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SettingsSection() {
  return (
    <section aria-labelledby="settings-heading" className="tf-card rounded-xl p-5">
      <div className="mb-4 flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
          <InfoIcon className="h-4 w-4" />
        </div>
        <div>
          <h2
            id="settings-heading"
            className="text-sm font-semibold tracking-tight text-slate-100"
          >
            Console Settings (Read-only Preview)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Milestone M1.4.2 uses local static mock data only. Backend configuration and authentication are out of scope for this milestone.
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
        <div className="rounded-lg border border-slate-800/90 bg-slate-900/55 p-3.5">
          <dt className="text-slate-500">Frontend Runtime</dt>
          <dd className="mt-1 font-mono text-slate-200">Next.js 16 App Router · React 19</dd>
        </div>
        <div className="rounded-lg border border-slate-800/90 bg-slate-900/55 p-3.5">
          <dt className="text-slate-500">Styling Engine</dt>
          <dd className="mt-1 font-mono text-slate-200">Tailwind CSS v4 (Turbopack loader)</dd>
        </div>
        <div className="rounded-lg border border-slate-800/90 bg-slate-900/55 p-3.5">
          <dt className="text-slate-500">Backend API Integration</dt>
          <dd className="mt-1 font-mono text-amber-300">Not connected (M1.4.2 UI preview)</dd>
        </div>
        <div className="rounded-lg border border-slate-800/90 bg-slate-900/55 p-3.5">
          <dt className="text-slate-500">Authentication</dt>
          <dd className="mt-1 font-mono text-slate-300">Disabled (planned milestone)</dd>
        </div>
      </dl>
    </section>
  );
}
