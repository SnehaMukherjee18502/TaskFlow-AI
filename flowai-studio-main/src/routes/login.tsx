import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaGoogle, FaGithub, FaApple } from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
import { Logo } from "@/components/app-shell";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Sign in — TaskFlow AI" }] }),
});

import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "@tanstack/react-router";

function LoginPage() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      await login({ email, password });
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left visual */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-30" />
        <div className="absolute -top-40 -left-20 h-[500px] w-[500px] rounded-full bg-gradient-primary opacity-40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan opacity-20 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative z-10"><Logo /></div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs">
            <HiOutlineSparkles className="h-3.5 w-3.5 text-cyan" /> AI-powered productivity
          </div>
          <h2 className="mt-5 text-4xl font-display font-semibold tracking-tight">Welcome back to your workspace.</h2>
          <p className="mt-3 text-muted-foreground">Sign in to pick up where you left off — your AI assistant has been busy.</p>
          <div className="mt-8 glass-strong rounded-2xl p-4">
            <p className="text-sm font-medium">"TaskFlow AI replaced four tools for us. Velocity is up 31%."</p>
            <p className="mt-2 text-xs text-muted-foreground">— Sara Lin, Head of Product</p>
          </div>
        </motion.div>
        <div className="relative z-10 text-xs text-muted-foreground">© 2026 TaskFlow AI</div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 sm:p-10 relative">
        <div className="lg:hidden absolute top-6 left-6"><Logo /></div>
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md glass-strong rounded-3xl p-8 shadow-elegant"
        >
          <h1 className="text-2xl font-display font-semibold tracking-tight">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">New here? <Link to="/signup" className="text-foreground hover:underline">Create an account</Link></p>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {[FaGoogle, FaGithub, FaApple].map((Icon, i) => (
              <button key={i} className="flex items-center justify-center rounded-xl glass py-2.5 hover:bg-surface-2 transition">
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> or continue with email <div className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs">
                {error}
              </div>
            )}
            <div>
              <label className="text-xs text-muted-foreground">Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com" 
                className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50" 
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs text-muted-foreground">Password</label>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Forgot?</a>
              </div>
              <div className="relative">
                <input 
                  type={show ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="mt-1.5 w-full rounded-xl bg-surface border border-border/60 px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50" 
                />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {show ? <HiOutlineEyeSlash className="h-4 w-4" /> : <HiOutlineEye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="block text-center w-full rounded-xl bg-gradient-primary py-2.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
