import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiOutlineChatBubbleLeftRight, HiOutlinePlus } from "react-icons/hi2";
import { AppShell } from "@/components/app-shell";
import { MotionCard } from "@/components/ui-card";
import { activity, projects, team } from "@/lib/mock-data";

export const Route = createFileRoute("/team")({
  component: () => <AppShell><TeamPage /></AppShell>,
  head: () => ({ meta: [{ title: "Team — TaskFlow AI" }] }),
});

const statusDot: Record<string, string> = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-muted-foreground/50",
};

function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Team workspace</h1>
          <p className="text-sm text-muted-foreground">Your crew, projects, and chatter — one place.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-glow">
          <HiOutlinePlus className="h-4 w-4" /> Invite
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {team.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            whileHover={{ y: -2 }}
            className="rounded-2xl glass p-4 text-center"
          >
            <div className="relative mx-auto h-14 w-14 rounded-full bg-gradient-primary grid place-items-center text-sm font-semibold text-white shadow-glow">
              {m.initials}
              <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ring-2 ring-card ${statusDot[m.status]}`} />
            </div>
            <p className="mt-3 text-sm font-medium truncate">{m.name}</p>
            <p className="text-xs text-muted-foreground truncate">{m.role}</p>
            <p className="mt-2 text-xs text-muted-foreground">{m.tasks} tasks</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MotionCard className="lg:col-span-2">
          <h3 className="font-semibold">Shared projects</h3>
          <div className="mt-4 space-y-3">
            {projects.map(p => (
              <div key={p.id} className="rounded-xl bg-surface border border-border/60 p-4 flex items-center gap-4">
                <div className={`h-10 w-10 rounded-xl bg-gradient-to-r ${p.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{p.desc}</p>
                </div>
                <div className="hidden sm:flex -space-x-2">
                  {team.slice(0, p.members > 5 ? 5 : p.members).map(m => (
                    <div key={m.id} className="h-7 w-7 rounded-full bg-gradient-primary ring-2 ring-card grid place-items-center text-[10px] font-semibold text-white">
                      {m.initials}
                    </div>
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{p.progress}%</p>
                  <p className="text-xs text-muted-foreground">{p.members} members</p>
                </div>
              </div>
            ))}
          </div>
        </MotionCard>

        <MotionCard delay={0.05}>
          <div className="flex items-center gap-2">
            <HiOutlineChatBubbleLeftRight className="h-4 w-4 text-cyan" />
            <h3 className="font-semibold">Team chatter</h3>
          </div>
          <div className="mt-4 space-y-4">
            {activity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-primary grid place-items-center text-[10px] font-semibold text-white">
                  {a.user.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 rounded-xl bg-surface border border-border/60 p-3 text-sm">
                  <p><span className="font-medium">{a.user}</span></p>
                  <p className="text-muted-foreground mt-0.5">{a.action}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{a.time} ago</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input placeholder="Send a message…" className="flex-1 rounded-xl bg-surface border border-border/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50" />
            <button className="rounded-xl bg-gradient-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-glow">Send</button>
          </div>
        </MotionCard>
      </div>
    </div>
  );
}
