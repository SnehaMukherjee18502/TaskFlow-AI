import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaGoogle, FaGithub, FaApple } from "react-icons/fa";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import { Logo } from "@/components/app-shell";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({ meta: [{ title: "Create your account — TaskFlow AI" }] }),
});

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) {
      setError("Please agree to the Terms and Privacy Policy");
      return;
    }
    
    setError("");
    setLoading(true);
    try {
      await signup({ name, email, password });
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-6 sm:p-10 order-2 lg:order-1 relative">
        <div className="lg:hidden absolute top-6 left-6"><Logo /></div>
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md glass-strong rounded-3xl p-8 shadow-elegant"
        >
          <h1 className="text-2xl font-display font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Already have an account? <Link to="/login" className="text-foreground hover:underline">Sign in</Link></p>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {[FaGoogle, FaGithub, FaApple].map((Icon, i) => (
              <button key={i} className="flex items-center justify-center rounded-xl glass py-2.5 hover:bg-surface-2 transition">
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> or with email <div className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs">
                {error}
              </div>
            )}
            <div>
              <label className="text-xs text-muted-foreground">Full name</label>
              <input 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50" 
                placeholder="Aria Mehta" 
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Work email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50" 
                placeholder="you@company.com" 
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="At least 6 characters"
              />
            </div>
            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input 
                type="checkbox" 
                checked={agree} 
                onChange={(e) => setAgree(e.target.checked)} 
                className="mt-0.5 accent-[oklch(0.66_0.21_285)]" 
              />
              I agree to the <a href="#" className="text-foreground hover:underline">Terms</a> and <a href="#" className="text-foreground hover:underline">Privacy Policy</a>.
            </label>
            <button
              type="submit"
              disabled={loading}
              className="block text-center w-full rounded-xl bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </motion.div>
      </div>

      <div className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden order-1 lg:order-2">
        <div className="absolute inset-0 bg-gradient-cyan opacity-25" />
        <div className="absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-gradient-primary opacity-30 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative z-10 flex justify-end"><Logo /></div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-md">
          <h2 className="text-4xl font-display font-semibold tracking-tight">Get set up in under 2 minutes.</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Free forever for individuals",
              "AI-powered task planning",
              "Beautiful boards, lists, and analytics",
              "No credit card required",
            ].map(t => (
              <li key={t} className="flex items-start gap-2">
                <HiOutlineCheckCircle className="h-5 w-5 text-cyan shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <div className="relative z-10 text-xs text-muted-foreground text-right">© 2026 TaskFlow AI</div>
      </div>
    </div>
  );
}
