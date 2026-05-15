import { createFileRoute } from "@tanstack/react-router";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import { HiOutlineSparkles, HiOutlineCheckCircle, HiOutlineClock, HiOutlineFire, HiOutlineRectangleStack } from "react-icons/hi2";
import { AppShell } from "@/components/app-shell";
import { MotionCard, StatCard } from "@/components/ui-card";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useMemo } from "react";
import { priorityColor, statusColor } from "@/lib/mock-data";

export const Route = createFileRoute("/analytics")({
  component: () => <AppShell><Analytics /></AppShell>,
  head: () => ({ meta: [{ title: "Analytics — TaskFlow AI" }] }),
});

const PRIORITY_COLORS = {
  Critical: "oklch(0.60 0.15 15)",
  High: "oklch(0.70 0.15 45)",
  Medium: "oklch(0.80 0.15 200)",
  Low: "oklch(0.90 0.05 200)",
};

const STATUS_COLORS = {
  Todo: "oklch(0.70 0.02 260)",
  "In Progress": "oklch(0.66 0.21 285)",
  Done: "oklch(0.76 0.17 155)",
};

function Analytics() {
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: api.getTasks,
  });

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Done").length;
    const pending = total - completed;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const highPriority = tasks.filter(t => t.priority === "High" || t.priority === "Critical").length;

    return { total, completed, pending, rate, highPriority };
  }, [tasks]);

  const priorityData = useMemo(() => {
    const counts: Record<string, number> = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    tasks.forEach(t => { if (counts[t.priority] !== undefined) counts[t.priority]++; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [tasks]);

  const statusData = useMemo(() => {
    const counts: Record<string, number> = { Todo: 0, "In Progress": 0, Done: 0 };
    tasks.forEach(t => { if (counts[t.status] !== undefined) counts[t.status]++; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-12 w-64 bg-surface-2 rounded-xl mb-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-surface-2 rounded-2xl border border-border/40" />)}
        </div>
        <div className="h-80 bg-surface-2 rounded-2xl border border-border/40" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">Real-time performance metrics and task distribution.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value={stats.total.toString()} icon={<HiOutlineRectangleStack className="h-5 w-5" />} />
        <StatCard label="Completed" value={stats.completed.toString()} delta={`${stats.rate}% rate`} icon={<HiOutlineCheckCircle className="h-5 w-5 text-success" />} />
        <StatCard label="Pending" value={stats.pending.toString()} icon={<HiOutlineClock className="h-5 w-5 text-warning" />} />
        <StatCard label="High Priority" value={stats.highPriority.toString()} deltaPositive={false} icon={<HiOutlineFire className="h-5 w-5 text-destructive" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard className="lg:col-span-2">
          <h3 className="font-semibold">Priority Distribution</h3>
          <p className="text-xs text-muted-foreground mb-4">Task volume by severity</p>
          <div className="h-72">
            {tasks.length > 0 ? (
              <ResponsiveContainer>
                <BarChart data={priorityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.30 0.02 270 / 0.4)" />
                  <XAxis dataKey="name" stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "oklch(0.20 0.028 270)", border: "1px solid oklch(0.30 0.02 270)", borderRadius: 12 }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name as keyof typeof PRIORITY_COLORS]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full grid place-items-center text-sm text-muted-foreground italic border-2 border-dashed border-border/40 rounded-2xl">
                No tasks found for priority mapping
              </div>
            )}
          </div>
        </MotionCard>

        <MotionCard delay={0.05}>
          <h3 className="font-semibold">Workflow Health</h3>
          <p className="text-xs text-muted-foreground mb-4">Status breakdown</p>
          <div className="h-56">
            {tasks.length > 0 ? (
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name as keyof typeof STATUS_COLORS]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "oklch(0.20 0.028 270)", border: "1px solid oklch(0.30 0.02 270)", borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full grid place-items-center text-xs text-muted-foreground italic">
                Insufficient status data
              </div>
            )}
          </div>
          <div className="mt-4 space-y-2">
            {statusData.map(s => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[s.name as keyof typeof STATUS_COLORS] }} />
                  {s.name}
                </span>
                <span className="font-medium">{s.value}</span>
              </div>
            ))}
          </div>
        </MotionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard delay={0.1} className="lg:col-span-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <HiOutlineSparkles className="h-4 w-4 text-cyan" />
              <h3 className="font-semibold">AI Assistant Analysis</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-3 text-sm">
                {stats.total > 0 ? (
                  <>
                    <li className="flex items-start gap-3 rounded-xl glass p-3 border-l-4 border-success">
                      <div>
                        <p className="font-medium text-success">Completion Success</p>
                        <p className="text-muted-foreground text-xs mt-1">You've successfully shipped {stats.completed} tasks, achieving a {stats.rate}% completion rate.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-xl glass p-3 border-l-4 border-destructive">
                      <div>
                        <p className="font-medium text-destructive">Priority Alert</p>
                        <p className="text-muted-foreground text-xs mt-1">{stats.highPriority} critical/high priority tasks are pending. Focus here to de-risk your roadmap.</p>
                      </div>
                    </li>
                  </>
                ) : (
                  <li className="glass rounded-xl p-4 text-center italic text-muted-foreground">
                    Start creating tasks to see AI-driven performance insights.
                  </li>
                )}
              </ul>
              <div className="rounded-2xl glass p-5 flex flex-col justify-center">
                <p className="text-sm font-medium">Workspace Efficiency</p>
                <div className="mt-4 h-2 w-full rounded-full bg-border overflow-hidden">
                  <div className="h-full bg-gradient-primary transition-all duration-1000" style={{ width: `${stats.rate}%` }} />
                </div>
                <p className="mt-3 text-2xl font-display font-semibold tracking-tight">{stats.rate}%</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Overall Completion</p>
              </div>
            </div>
          </div>
        </MotionCard>
      </div>
    </div>
  );
}
