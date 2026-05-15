import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineUser, HiOutlineBuildingOffice2, HiOutlineBell, HiOutlineLockClosed,
  HiOutlineSwatch, HiOutlineSparkles,
} from "react-icons/hi2";
import { AppShell } from "@/components/app-shell";
import { MotionCard } from "@/components/ui-card";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/settings")({
  component: () => <AppShell><Settings /></AppShell>,
  head: () => ({ meta: [{ title: "Settings — TaskFlow AI" }] }),
});

const sections = [
  { id: "profile", label: "Profile", Icon: HiOutlineUser },
  { id: "workspace", label: "Workspace", Icon: HiOutlineBuildingOffice2 },
  { id: "notifications", label: "Notifications", Icon: HiOutlineBell },
  { id: "security", label: "Security", Icon: HiOutlineLockClosed },
  { id: "appearance", label: "Appearance", Icon: HiOutlineSwatch },
] as const;

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-gradient-primary" : "bg-surface-2 border border-border/60"}`}
    >
      <motion.span
        animate={{ x: checked ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
      />
    </button>
  );
}

function Settings() {
  const { user } = useAuth();
  const [active, setActive] = useState<typeof sections[number]["id"]>("profile");
  const [notifs, setNotifs] = useState({ email: true, push: false, mentions: true, weekly: true });
  const [theme, setTheme] = useState<"dark" | "midnight" | "violet">("dark");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and workspace.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
        <nav className="space-y-1">
          {sections.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active === id ? "bg-surface text-foreground border border-border/60" : "text-muted-foreground hover:bg-surface/60"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>

        <div className="space-y-4">
          {active === "profile" && (
            <MotionCard>
              <h3 className="font-semibold">Profile</h3>
              <div className="mt-5 flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-gradient-primary grid place-items-center text-lg font-semibold text-white shadow-glow uppercase">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="flex gap-2">
                  <button className="rounded-xl glass px-3 py-2 text-sm hover:bg-surface-2">Upload</button>
                  <button className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Remove</button>
                </div>
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Full name" value={user?.name || ""} />
                <Field label="Email" value={user?.email || ""} />
              </div>
              <div className="mt-6 flex justify-end">
                <button className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow">Save changes</button>
              </div>
            </MotionCard>
          )}

          {active === "workspace" && (
            <MotionCard>
              <h3 className="font-semibold">Workspace</h3>
              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <Field label="Workspace name" value="TaskFlow HQ" />
                <Field label="URL" value="taskflow.ai/hq" />
                <Field label="Default timezone" value="Pacific (PST)" />
                <Field label="Week starts on" value="Monday" />
              </div>
            </MotionCard>
          )}

          {active === "notifications" && (
            <MotionCard>
              <h3 className="font-semibold">Notifications</h3>
              <div className="mt-5 space-y-4">
                {([
                  ["email", "Email notifications", "Updates and digests via email"],
                  ["push", "Push notifications", "Realtime alerts on desktop and mobile"],
                  ["mentions", "Mentions only", "Notify only when someone @mentions you"],
                  ["weekly", "Weekly AI digest", "A smart summary every Monday morning"],
                ] as const).map(([key, label, desc]) => (
                  <div key={key} className="flex items-center justify-between rounded-xl bg-surface border border-border/60 p-4">
                    <div>
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <Toggle checked={notifs[key]} onChange={(v) => setNotifs(n => ({ ...n, [key]: v }))} />
                  </div>
                ))}
              </div>
            </MotionCard>
          )}

          {active === "security" && (
            <MotionCard>
              <h3 className="font-semibold">Security</h3>
              <div className="mt-5 space-y-4">
                <Field label="Current password" value="" placeholder="••••••••" type="password" />
                <Field label="New password" value="" placeholder="At least 8 characters" type="password" />
                <div className="rounded-xl bg-surface border border-border/60 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Two-factor authentication</p>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Toggle checked={true} onChange={() => {}} />
                </div>
              </div>
            </MotionCard>
          )}

          {active === "appearance" && (
            <MotionCard>
              <div className="flex items-center gap-2">
                <HiOutlineSparkles className="h-4 w-4 text-cyan" />
                <h3 className="font-semibold">Appearance</h3>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Pick a theme that matches your vibe.</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {([
                  { id: "dark" as const, label: "Indigo", g: "from-indigo-500 to-violet-500" },
                  { id: "midnight" as const, label: "Midnight", g: "from-blue-600 to-cyan-500" },
                  { id: "violet" as const, label: "Violet", g: "from-fuchsia-500 to-purple-600" },
                ]).map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`rounded-2xl p-4 text-left border transition ${theme === t.id ? "border-primary shadow-glow" : "border-border/60 hover:bg-surface-2"}`}
                  >
                    <div className={`h-16 rounded-xl bg-gradient-to-br ${t.g}`} />
                    <p className="mt-3 text-sm font-medium">{t.label}</p>
                  </button>
                ))}
              </div>
            </MotionCard>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, placeholder, type = "text" }: { label: string; value: string; placeholder?: string; type?: string }) {
  const [v, setV] = useState(value);
  return (
    <div>
      <label className="text-xs text-muted-foreground">{label}</label>
      <input
        type={type}
        value={v}
        placeholder={placeholder}
        onChange={(e) => setV(e.target.value)}
        className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
      />
    </div>
  );
}
