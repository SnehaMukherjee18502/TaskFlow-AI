import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        "rounded-2xl bg-card/70 backdrop-blur-xl border border-border/60 shadow-card p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function MotionCard({ className, children, delay = 0 }: { className?: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={cn("rounded-2xl bg-card/70 backdrop-blur-xl border border-border/60 shadow-card p-5", className)}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({ label, value, delta, deltaPositive = true, icon }: { label: string; value: string; delta?: string; deltaPositive?: boolean; icon?: React.ReactNode }) {
  return (
    <MotionCard className="relative overflow-hidden">
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-display font-semibold tracking-tight">{value}</p>
          {delta && (
            <p className={cn("mt-1 text-xs font-medium", deltaPositive ? "text-success" : "text-destructive")}>
              {deltaPositive ? "▲" : "▼"} {delta}
            </p>
          )}
        </div>
        {icon && <div className="h-10 w-10 rounded-xl bg-surface-2 grid place-items-center text-foreground">{icon}</div>}
      </div>
    </MotionCard>
  );
}
