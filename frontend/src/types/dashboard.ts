export type NavSection =
  | "overview"
  | "tasks"
  | "schedules"
  | "workers"
  | "events"
  | "settings";

export type TaskStatus =
  | "queued"
  | "running"
  | "succeeded"
  | "failed"
  | "retrying";

export type TaskPriority = "low" | "normal" | "high" | "critical";

export type WorkerStatus = "online" | "offline";

export type ActivityEventType =
  | "enqueued"
  | "started"
  | "succeeded"
  | "failed"
  | "retrying"
  | "worker_offline";

export interface NavItem {
  id: NavSection;
  label: string;
  description: string;
  badge?: string;
}

export interface MetricCardData {
  id: "total" | "running" | "succeeded" | "failed";
  label: string;
  value: string;
  secondary: string;
  delta: string;
  deltaTone: "positive" | "negative" | "neutral" | "info";
}

export type ActivityRange = "24h" | "7d";

export interface ExecutionActivityPoint {
  label: string;
  succeeded: number;
  running: number;
  failed: number;
}

export interface WorkerNode {
  id: string;
  name: string;
  region: string;
  queue: string;
  status: WorkerStatus;
  activeTasks: number;
  concurrencyLimit: number;
  cpuPercent: number;
  memoryPercent: number;
  lastHeartbeat: string;
}

export interface TaskRecord {
  id: string;
  name: string;
  queue: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  duration: string;
  workerId: string | null;
  attempts: number;
}

export interface LifecycleEvent {
  id: string;
  type: ActivityEventType;
  taskId?: string;
  title: string;
  detail: string;
  timestamp: string;
}

export interface MockNotification {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: "warning" | "error" | "info";
}

export interface SchedulePreview {
  id: string;
  name: string;
  cron: string;
  timezone: string;
  queue: string;
  nextRun: string;
  enabled: boolean;
}
