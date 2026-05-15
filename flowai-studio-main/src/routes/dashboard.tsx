import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle, HiOutlineClock, HiOutlineBolt, HiOutlineSparkles,
  HiOutlineRectangleStack, HiOutlineFire,
} from "react-icons/hi2";
import { AppShell } from "@/components/app-shell";
import { Card, MotionCard, StatCard } from "@/components/ui-card";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar, CartesianGrid,
} from "recharts";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api, Task } from "@/lib/api";
import { activity, statusColor, priorityColor } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/dashboard")({
  component: () => <AppShell><Dashboard /></AppShell>,
  head: () => ({ meta: [{ title: "Dashboard — TaskFlow AI" }] }),
});

function Dashboard() {
  const { user } = useAuth();
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: api.getTasks,
  });

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(t => t.status === 'Todo').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const doneTasks = tasks.filter(t => t.status === 'Done').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'High' || t.priority === 'Critical').length;
  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  // Derive projects from tasks
  const projectGroups = tasks.reduce((acc, task) => {
    if (!acc[task.project]) {
      acc[task.project] = { name: task.project, total: 0, done: 0 };
    }
    acc[task.project].total++;
    if (task.status === 'Done') acc[task.project].done++;
    return acc;
  }, {} as Record<string, { name: string, total: number, done: number }>);

  const projectSummaries = Object.values(projectGroups).map((p, i) => ({
    id: p.name,
    name: p.name,
    desc: `${p.total} active tasks in this workspace.`,
    progress: Math.round((p.done / p.total) * 100),
    color: i % 3 === 0 ? "from-primary to-cyan" : i % 3 === 1 ? "from-warning to-destructive" : "from-success to-emerald"
  }));

  // Generate real chart data from tasks
  const productivityData = useMemo(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return { day: days[d.getDay()], count: 0, fullDate: d.toDateString() };
    }).reverse();

    tasks.forEach(task => {
      if (task.createdAt) {
        const taskDate = new Date(task.createdAt).toDateString();
        const dayMatch = last7Days.find(d => d.fullDate === taskDate);
        if (dayMatch) dayMatch.count++;
      }
    });

    return last7Days.map(d => ({ day: d.day, focus: d.count * 1.5, tasks: d.count }));
  }, [tasks]);

  const completionData = useMemo(() => {
    const statusCounts = {
      Todo: tasks.filter(t => t.status === 'Todo').length,
      'In Progress': tasks.filter(t => t.status === 'In Progress').length,
      Done: tasks.filter(t => t.status === 'Done').length,
    };
    return [
      { name: 'Todo', value: statusCounts.Todo },
      { name: 'In Progress', value: statusCounts['In Progress'] },
      { name: 'Done', value: statusCounts.Done },
    ];
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-12 w-64 bg-surface-2 rounded-xl mb-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-surface-2 rounded-2xl border border-border/40" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-80 bg-surface-2 rounded-2xl border border-border/40" />
          <div className="h-80 bg-surface-2 rounded-2xl border border-border/40" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back, {user?.name || 'User'} 👋</p>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Here's your workspace today</h1>
        </div>
        <button className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm hover:bg-surface-2 transition">
          <HiOutlineSparkles className="h-4 w-4 text-cyan" /> Ask AI
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value={totalTasks.toString()} delta={`${doneTasks} done`} icon={<HiOutlineRectangleStack className="h-5 w-5" />} />
        <StatCard label="Todo" value={todoTasks.toString()} icon={<HiOutlineClock className="h-5 w-5" />} />
        <StatCard label="In Progress" value={inProgressTasks.toString()} icon={<HiOutlineBolt className="h-5 w-5" />} />
        <StatCard label="Critical/High" value={highPriorityTasks.toString()} deltaPositive={false} icon={<HiOutlineFire className={`h-5 w-5 ${highPriorityTasks > 0 ? 'text-destructive' : ''}`} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Workflow Velocity</h3>
              <p className="text-xs text-muted-foreground">New tasks added per day</p>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gradient-primary" /> Activity
            </div>
          </div>
          <div className="h-64 mt-4">
            {tasks.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={productivityData}>
                  <defs>
                    <linearGradient id="aG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.66 0.21 285)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.66 0.21 285)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.30 0.02 270 / 0.4)" />
                  <XAxis dataKey="day" stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "oklch(0.20 0.028 270)", border: "1px solid oklch(0.30 0.02 270)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="tasks" stroke="oklch(0.66 0.21 285)" strokeWidth={2.5} fill="url(#aG)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full grid place-items-center text-sm text-muted-foreground italic border-2 border-dashed border-border/40 rounded-2xl">
                Insufficient data for velocity chart
              </div>
            )}
          </div>
        </MotionCard>

        <MotionCard delay={0.05} className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <HiOutlineSparkles className="h-4 w-4 text-white" />
              </div>
              <h3 className="font-semibold">AI Insights</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              {totalTasks > 0 ? (
                <>
                  <li className="flex items-start gap-3 rounded-xl glass p-3">
                    <HiOutlineCheckCircle className="h-4 w-4 mt-0.5 text-success" />
                    <span>You've completed {completionRate}% of your tasks.</span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl glass p-3">
                    <HiOutlineFire className="h-4 w-4 mt-0.5 text-warning" />
                    <span>{highPriorityTasks} high priority tasks need attention.</span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl glass p-3">
                    <HiOutlineClock className="h-4 w-4 mt-0.5 text-cyan" />
                    <span>{todoTasks} tasks are still in your backlog.</span>
                  </li>
                </>
              ) : (
                <li className="flex items-start gap-3 rounded-xl glass p-3 italic text-muted-foreground">
                  No task data available for insights.
                </li>
              )}
            </ul>
            <button className="mt-4 w-full rounded-xl bg-gradient-primary py-2 text-sm font-medium text-primary-foreground shadow-glow">
              Optimize workflow
            </button>
          </div>
        </MotionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Recent projects</h3>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">View all</a>
          </div>
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            {projectSummaries.map(p => (
              <motion.div
                key={p.id}
                whileHover={{ y: -2 }}
                className="rounded-xl bg-surface border border-border/60 p-4 hover:bg-surface-2 transition"
              >
                <p className="mt-3 font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${p.color}`} style={{ width: `${p.progress}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground">{p.progress}%</span>
                </div>
              </motion.div>
            ))}
            {projectSummaries.length === 0 && (
              <div className="col-span-2 py-8 text-center text-sm text-muted-foreground italic border-2 border-dashed border-border/40 rounded-xl">
                No active projects found.
              </div>
            )}
          </div>
        </MotionCard>

        <MotionCard delay={0.05}>
          <h3 className="font-semibold">Team activity</h3>
          <ul className="mt-4 space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-primary grid place-items-center text-[10px] font-semibold text-white">
                  {a.user.split(" ").map((n: string) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p><span className="font-medium">{a.user}</span> <span className="text-muted-foreground">{a.action}</span></p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.time} ago</p>
                </div>
              </li>
            ))}
            {activity.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-sm text-muted-foreground italic">No recent activity found.</p>
              </div>
            )}
          </ul>
        </MotionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Upcoming deadlines</h3>
            <span className="text-xs text-muted-foreground">{tasks.length} tasks</span>
          </div>
          <div className="mt-4 divide-y divide-border/60">
            {tasks.slice(0, 5).map(t => (
              <div key={t._id} className="flex items-center gap-3 py-3">
                <div className="h-2 w-2 rounded-full bg-gradient-primary" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{t.title}</p>
                  <p className="text-xs text-muted-foreground">{t.project} • Due {t.due}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full border ${priorityColor[t.priority] || priorityColor['Medium']}`}>{t.priority}</span>
                <span className={`hidden sm:inline-flex text-[10px] px-2 py-1 rounded-full ${statusColor[t.status] || statusColor['Todo']}`}>{t.status}</span>
              </div>
            ))}
            {tasks.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground italic">No upcoming tasks</p>}
          </div>
        </MotionCard>

        <Card>
          <h3 className="font-semibold">Task Status</h3>
          <p className="text-xs text-muted-foreground">Real-time distribution</p>
          <div className="h-48 mt-3">
            {tasks.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={completionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.30 0.02 270 / 0.4)" />
                  <XAxis dataKey="name" stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "oklch(0.20 0.028 270)", border: "1px solid oklch(0.30 0.02 270)", borderRadius: 12 }} />
                  <Bar dataKey="value" fill="oklch(0.66 0.21 285)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full grid place-items-center text-xs text-muted-foreground italic">
                No tasks to distribute
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
