import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  HiOutlineSquares2X2, HiOutlineRectangleStack, HiOutlineUserGroup,
  HiOutlineChartBarSquare, HiOutlineCog6Tooth, HiOutlineSparkles,
  HiOutlineMagnifyingGlass, HiOutlineBell, HiOutlineBars3, HiXMark,
  HiOutlinePlus, HiChevronDown,
} from "react-icons/hi2";
import { notifications } from "@/lib/mock-data";

const nav = [
  { to: "/dashboard", label: "Dashboard", Icon: HiOutlineSquares2X2 },
  { to: "/tasks", label: "Tasks", Icon: HiOutlineRectangleStack },
  { to: "/team", label: "Team", Icon: HiOutlineUserGroup },
  { to: "/analytics", label: "Analytics", Icon: HiOutlineChartBarSquare },
  { to: "/settings", label: "Settings", Icon: HiOutlineCog6Tooth },
] as const;

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const text = size === "sm" ? "text-base" : "text-lg";
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="relative h-8 w-8 rounded-xl bg-gradient-primary shadow-glow grid place-items-center">
        <HiOutlineSparkles className="h-4 w-4 text-white" />
      </div>
      <span className={`font-display font-semibold tracking-tight ${text}`}>
        TaskFlow <span className="gradient-text">AI</span>
      </span>
    </Link>
  );
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
      <motion.aside
        initial={false}
        animate={{ x: 0 }}
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 border-r border-border/60
          bg-sidebar/80 backdrop-blur-xl transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-border/60">
          <Logo />
          <button onClick={onClose} className="lg:hidden text-muted-foreground hover:text-foreground">
            <HiXMark className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            <HiOutlinePlus className="h-4 w-4" />
            New task
          </button>
        </div>

        <nav className="px-3 space-y-1">
          {nav.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              activeProps={{ className: "bg-sidebar-accent text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground" }}
              className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition"
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="glass rounded-2xl p-4 gradient-border">
            <div className="flex items-center gap-2 text-sm font-medium">
              <HiOutlineSparkles className="h-4 w-4 text-cyan" />
              AI Assistant
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Your AI assistant is ready to help you plan your week.
            </p>
            <button className="mt-3 w-full rounded-lg bg-foreground/10 hover:bg-foreground/15 text-xs py-2 transition">
              Generate plan
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}

import { useAuth } from "@/hooks/use-auth";

function Topbar({ onMenu }: { onMenu: () => void }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="flex h-full items-center gap-3 px-4 sm:px-6">
        <button onClick={onMenu} className="lg:hidden text-muted-foreground hover:text-foreground">
          <HiOutlineBars3 className="h-6 w-6" />
        </button>
        <div className="relative flex-1 max-w-xl">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search tasks, projects, people…"
            className="w-full rounded-xl bg-surface border border-border/60 pl-9 pr-16 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          <kbd className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground border border-border rounded px-1.5 py-0.5">
            ⌘K
          </kbd>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setNotifOpen(v => !v)}
              className="relative h-10 w-10 grid place-items-center rounded-xl hover:bg-surface transition"
            >
              <HiOutlineBell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-gradient-primary" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  className="absolute right-0 mt-2 w-80 glass-strong rounded-2xl shadow-elegant overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-border/60 text-sm font-medium">Notifications</div>
                  <div className="max-h-80 overflow-auto">
                    {notifications.map(n => (
                      <div key={n.id} className="px-4 py-3 flex items-start gap-3 hover:bg-surface-2 transition">
                        <div className="flex-1 text-sm">
                          <p>{n.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{n.time} ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(v => !v)}
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-surface transition"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center text-xs font-semibold text-white uppercase">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <HiChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  className="absolute right-0 mt-2 w-56 glass-strong rounded-2xl shadow-elegant overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-border/60">
                    <p className="text-sm font-medium truncate">{user?.name || 'Workspace User'}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email || 'user@taskflow.ai'}</p>
                  </div>
                  <div className="py-1 text-sm">
                    {["Profile", "Workspace", "Billing"].map(i => (
                      <Link key={i} to="/settings" className="block px-4 py-2 hover:bg-surface-2 transition">{i}</Link>
                    ))}
                    <button 
                      onClick={() => logout()}
                      className="w-full text-left px-4 py-2 hover:bg-surface-2 text-destructive transition"
                    >
                      Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}

import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user && location.pathname !== '/' && location.pathname !== '/login' && location.pathname !== '/signup') {
      navigate({ to: '/login' });
    }
  }, [user, loading, location.pathname, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-primary animate-pulse grid place-items-center">
            <HiOutlineSparkles className="h-6 w-6 text-white" />
          </div>
          <p className="text-sm text-muted-foreground animate-pulse">Syncing workspace...</p>
        </div>
      </div>
    );
  }

  if (!user && location.pathname !== '/' && location.pathname !== '/login' && location.pathname !== '/signup') {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onMenu={() => setOpen(true)} />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex-1 px-4 sm:px-6 lg:px-8 py-6"
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
