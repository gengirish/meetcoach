"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    if (email === "demo@meetcoach.ai" && password === "demo123") {
      toast.success("Welcome back!");
      router.push("/dashboard");
    } else {
      toast.error("Invalid credentials. Use demo@meetcoach.ai / demo123");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Hero */}
        <div className="text-white space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📞</span>
            <span className="text-2xl font-bold text-indigo-400">MeetCoach</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Your AI Sales Coach.
            <br />
            <span className="text-indigo-400">Always Available.</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Paste any sales call transcript → get a detailed score, coaching
            feedback, and actionable improvements in seconds.
          </p>

          {/* Criteria badges */}
          <div className="flex flex-wrap gap-2">
            {["Discovery", "Rapport", "Objection Handling", "Value Proposition", "Closing", "Next Steps"].map((c) => (
              <span key={c} className="px-3 py-1 bg-indigo-600/30 border border-indigo-500/40 rounded-full text-sm text-indigo-300">
                {c}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { label: "Criteria Scored", value: "8" },
              { label: "Analysis Time", value: "< 15s" },
              { label: "Tracks Progress", value: "Yes" },
            ].map((s) => (
              <div key={s.label} className="text-center bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-indigo-400">{s.value}</div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Login form */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Sign in</h2>
          <p className="text-slate-500 text-sm mb-6">
            Demo credentials: <span className="font-mono text-indigo-600">demo@meetcoach.ai</span> /{" "}
            <span className="font-mono text-indigo-600">demo123</span>
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="demo@meetcoach.ai"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
