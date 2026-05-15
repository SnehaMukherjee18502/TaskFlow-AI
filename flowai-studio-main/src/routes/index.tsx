import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  HiOutlineSparkles, HiOutlineBolt, HiOutlineChartBarSquare, HiOutlineUserGroup,
  HiOutlineRectangleStack, HiOutlineCheckCircle, HiChevronDown, HiOutlineArrowRight,
  HiOutlineCpuChip, HiOutlineLockClosed, HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { Logo } from "@/components/app-shell";
import { productivity } from "@/lib/mock-data";
import {
  AreaChart, Area, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip,
} from "recharts";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "TaskFlow AI — AI-powered productivity for modern teams" },
      { name: "description", content: "Manage tasks, track productivity, and collaborate with AI-powered insights. Built for teams that ship." },
      { property: "og:title", content: "TaskFlow AI" },
      { property: "og:description", content: "AI-powered productivity & task management." },
    ],
  }),
});

function Nav() {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(96%,1100px)]">
      <div className="glass-strong rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-elegant">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition">Features</a>
          <a href="#ai" className="hover:text-foreground transition">AI</a>
          <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground px-3 py-2 transition">Sign in</Link>
          <Link to="/signup" className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-40 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[1000px] rounded-full bg-gradient-primary opacity-20 blur-[120px] pointer-events-none" />
      <div className="mx-auto max-w-6xl px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
          New — AI Plan Builder is live
          <HiOutlineArrowRight className="h-3 w-3" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-display font-semibold tracking-tight leading-[1.05]"
        >
          Productivity, <span className="gradient-text">reimagined</span>
          <br />
          with AI built in.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          TaskFlow AI helps modern teams plan, prioritize, and ship faster — with a beautifully simple
          workspace and an AI assistant that does the busywork for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/signup" className="rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            Start free — no card required
          </Link>
          <a href="#features" className="rounded-xl glass px-5 py-3 text-sm font-medium hover:bg-surface-2 transition">
            See how it works
          </a>
        </motion.div>

        <DashboardPreview />
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}
      className="relative mx-auto mt-16 max-w-5xl"
    >
      <div className="absolute -inset-4 bg-gradient-primary opacity-30 blur-3xl rounded-3xl" />
      <div className="relative glass-strong rounded-3xl p-3 shadow-elegant gradient-border">
        <div className="rounded-2xl bg-surface overflow-hidden border border-border/60">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/60">
            <span className="h-3 w-3 rounded-full bg-destructive/70" />
            <span className="h-3 w-3 rounded-full bg-warning/70" />
            <span className="h-3 w-3 rounded-full bg-success/70" />
            <div className="ml-4 text-xs text-muted-foreground">app.taskflow.ai/dashboard</div>
          </div>
          <div className="grid grid-cols-12 gap-4 p-4">
            <div className="col-span-3 hidden md:block space-y-2">
              {["Dashboard", "Tasks", "Team", "Analytics", "Settings"].map((l, i) => (
                <div key={l} className={`text-xs px-3 py-2 rounded-lg ${i === 0 ? "bg-gradient-primary text-white" : "text-muted-foreground hover:bg-surface-2"}`}>{l}</div>
              ))}
            </div>
            <div className="col-span-12 md:col-span-9 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { l: "Tasks done", v: "247", d: "+18%" },
                  { l: "Focus hours", v: "32.4h", d: "+9%" },
                  { l: "Team velocity", v: "94%", d: "+4%" },
                ].map(s => (
                  <div key={s.l} className="rounded-xl bg-card border border-border/60 p-3">
                    <p className="text-[10px] text-muted-foreground">{s.l}</p>
                    <p className="text-lg font-display font-semibold mt-1">{s.v}</p>
                    <p className="text-[10px] text-success">{s.d}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-card border border-border/60 p-3 h-44">
                <p className="text-xs text-muted-foreground mb-2">Weekly productivity</p>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={productivity}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="oklch(0.66 0.21 285)" stopOpacity={0.6} />
                        <stop offset="100%" stopColor="oklch(0.66 0.21 285)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="focus" stroke="oklch(0.66 0.21 285)" strokeWidth={2} fill="url(#g1)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Logos() {
  const names = ["Linear", "Notion", "Stripe", "Vercel", "Framer", "Slack"];
  return (
    <section className="py-16">
      <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Trusted by 12,000+ modern teams</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
        {names.map(n => (
          <div key={n} className="text-xl font-display font-semibold tracking-tight text-muted-foreground">{n}</div>
        ))}
      </div>
    </section>
  );
}

const features = [
  { Icon: HiOutlineBolt, title: "AI Automation", desc: "Auto-prioritize, auto-assign, and auto-summarize. Let AI handle the busywork." },
  { Icon: HiOutlineRectangleStack, title: "Beautiful Tasks", desc: "List, board, calendar — switch views instantly. Drag, drop, done." },
  { Icon: HiOutlineUserGroup, title: "Real-time Collab", desc: "Comment, mention, and ship together with realtime presence." },
  { Icon: HiOutlineChartBarSquare, title: "Insightful Analytics", desc: "Track velocity, focus time, and bottlenecks with elegant charts." },
  { Icon: HiOutlineCpuChip, title: "Smart AI Assistant", desc: "Ask anything — 'plan my week', 'summarize this project', and more." },
  { Icon: HiOutlineLockClosed, title: "Enterprise Security", desc: "SOC 2, SSO, SCIM, and granular roles for serious teams." },
];

function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium gradient-text">Everything you need</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-semibold tracking-tight">
            One workspace. Every workflow.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tasks, projects, docs, analytics — all in one beautifully fast surface, supercharged with AI.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group rounded-2xl glass p-6 hover:bg-surface-2/60 transition relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition" />
              <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                <f.Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AISection() {
  return (
    <section id="ai" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
        >
          <p className="text-sm font-medium gradient-text-cyan">AI Assistant</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-semibold tracking-tight">
            Your AI co-pilot for work.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Generate plans, summarize meetings, draft updates, and surface what matters.
            TaskFlow AI learns from how your team works.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Smart prioritization across all your projects",
              "AI-generated weekly plans tailored to your goals",
              "Auto-summaries for projects, tasks, and threads",
              "Natural language search across your workspace",
            ].map(t => (
              <li key={t} className="flex items-start gap-3">
                <HiOutlineCheckCircle className="h-5 w-5 text-cyan shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-cyan opacity-20 blur-3xl rounded-3xl" />
          <div className="relative glass-strong rounded-3xl p-5 gradient-border space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <HiOutlineSparkles className="h-4 w-4 text-cyan" /> Ask TaskFlow AI
            </div>
            <div className="rounded-xl bg-surface p-3 text-sm">Plan my week around the current roadmap.</div>
            <div className="rounded-xl bg-gradient-primary/15 border border-primary/30 p-3 text-sm space-y-2">
              <p className="font-medium">Here's a focused plan ✨</p>
              <ul className="text-muted-foreground space-y-1 text-xs list-disc list-inside">
                <li>Mon: Finalize onboarding flow review</li>
                <li>Tue: Sync with engineering on API integration</li>
                <li>Wed: Deep work — landing redesign QA</li>
                <li>Thu: Launch prep & comms draft</li>
                <li>Fri: Buffer + retro</li>
              </ul>
            </div>
            <button className="w-full rounded-xl bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow">
              Apply to my calendar
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AnalyticsShowcase() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl glass p-6 h-72">
            <p className="text-sm text-muted-foreground">Tasks completed this week</p>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={productivity}>
                <XAxis dataKey="day" stroke="oklch(0.72 0.02 260)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "oklch(0.20 0.028 270)", border: "1px solid oklch(0.30 0.02 270)", borderRadius: 12 }} />
                <Bar dataKey="tasks" fill="url(#barG)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.70 0.22 305)" />
                    <stop offset="100%" stopColor="oklch(0.66 0.21 285)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <p className="text-sm font-medium gradient-text">Analytics</p>
            <h2 className="mt-3 text-4xl font-display font-semibold tracking-tight">See progress in real time.</h2>
            <p className="mt-4 text-muted-foreground">Velocity, focus time, completion rates — track everything that matters with elegant, real-time dashboards.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Sara Lin", role: "Head of Product, Northwind", quote: "TaskFlow AI replaced four tools for us. Our weekly velocity is up 31%." },
  { name: "Marco Alvarez", role: "Engineering Lead, Lumen", quote: "The AI assistant feels like a senior PM on my team. Genuinely magical." },
  { name: "Priya Nair", role: "COO, Switchback", quote: "Beautiful, fast, and seriously powerful. Our team finally loves their PM tool." },
];

function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-4xl font-display font-semibold tracking-tight">Loved by teams that ship.</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl glass p-6"
            >
              <p className="text-foreground">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center text-xs font-semibold text-white">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  { name: "Free", price: "$0", desc: "For individuals exploring TaskFlow.", features: ["Up to 3 projects", "Basic AI assistant", "Mobile + web app"], cta: "Start free" },
  { name: "Pro", price: "$12", desc: "For teams that want it all.", features: ["Unlimited projects", "Advanced AI features", "Analytics & insights", "Priority support"], cta: "Start Pro trial", popular: true },
  { name: "Enterprise", price: "Custom", desc: "Security, SSO, and scale.", features: ["SSO + SCIM", "Audit logs", "Dedicated CSM", "Custom AI training"], cta: "Talk to sales" },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium gradient-text">Pricing</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-display font-semibold tracking-tight">Simple, transparent pricing.</h2>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade when your team grows.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {plans.map(p => (
            <div
              key={p.name}
              className={`relative rounded-2xl p-6 ${p.popular ? "glass-strong gradient-border shadow-glow" : "glass"}`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-3 py-1 text-xs font-medium text-white shadow-glow">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <p className="mt-5 text-4xl font-display font-semibold">
                {p.price}<span className="text-base text-muted-foreground font-normal">{p.name === "Pro" ? "/user/mo" : ""}</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2">
                    <HiOutlineCheckCircle className="h-4 w-4 text-cyan shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className={`mt-6 block text-center rounded-xl py-2.5 text-sm font-medium transition ${
                  p.popular ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-surface-2 hover:bg-surface"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "How is TaskFlow AI different from Notion or Linear?", a: "TaskFlow AI is built around an AI assistant that actively helps you plan, prioritize, and ship — not just store information." },
  { q: "Is my data secure?", a: "Yes. We're SOC 2 Type II certified, support SSO and SCIM, and never train AI on your private data." },
  { q: "Can I import from other tools?", a: "We support imports from Asana, Trello, Linear, Jira, Notion, and CSV." },
  { q: "Do you have a free plan?", a: "Yes — our Free plan is generous and forever free for individuals and small teams." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-4xl font-display font-semibold tracking-tight">Frequently asked questions</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl glass overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-medium">{f.q}</span>
                <HiChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16 text-center gradient-border">
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-[600px] rounded-full bg-gradient-primary opacity-30 blur-3xl" />
          <h2 className="relative text-4xl sm:text-5xl font-display font-semibold tracking-tight">
            Ship faster with <span className="gradient-text">TaskFlow AI</span>.
          </h2>
          <p className="relative mt-4 text-muted-foreground">Free forever for individuals. 14-day Pro trial for teams.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/signup" className="rounded-xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow">Get started free</Link>
            <a href="#pricing" className="rounded-xl glass px-6 py-3 text-sm font-medium hover:bg-surface-2 transition">View pricing</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-4 gap-8">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">AI-powered productivity for modern teams.</p>
        </div>
        {[
          { t: "Product", l: ["Features", "Pricing", "Changelog", "Roadmap"] },
          { t: "Company", l: ["About", "Careers", "Blog", "Press"] },
          { t: "Resources", l: ["Docs", "Help center", "Community", "Status"] },
        ].map(c => (
          <div key={c.t}>
            <p className="text-sm font-medium">{c.t}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.l.map(i => <li key={i}><a href="#" className="hover:text-foreground transition">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-6 mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© 2026 TaskFlow AI. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5"><HiOutlineGlobeAlt className="h-3.5 w-3.5" /> English</span>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <AISection />
      <AnalyticsShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
