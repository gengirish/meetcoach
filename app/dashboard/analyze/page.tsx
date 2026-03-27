"use client";

import { useState } from "react";
import { API_URL } from "@/lib/utils";
import { toast } from "sonner";
import { ChevronDown, ChevronUp, CheckCircle2, Target } from "lucide-react";

const CALL_TYPES = ["Discovery", "Demo", "Cold Call", "Follow-up", "Renewal", "Negotiation", "QBR", "Other"];

const CRITERIA = [
  { key: "discovery", label: "Discovery" },
  { key: "rapport", label: "Rapport" },
  { key: "objection_handling", label: "Objection Handling" },
  { key: "value_proposition", label: "Value Proposition" },
  { key: "closing", label: "Closing" },
  { key: "talk_time", label: "Talk Time" },
  { key: "next_steps", label: "Next Steps" },
  { key: "overall", label: "Overall" },
];

function ScoreCircle({ score }: { score: number }) {
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg className="absolute" width="112" height="112" viewBox="0 0 112 112">
        <circle cx="56" cy="56" r="46" fill="none" stroke="#e2e8f0" strokeWidth="10" />
        <circle
          cx="56"
          cy="56"
          r="46"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={`${(score / 100) * 289} 289`}
          strokeLinecap="round"
          transform="rotate(-90 56 56)"
        />
      </svg>
      <span className="font-bold text-3xl" style={{ color }}>
        {score}
      </span>
    </div>
  );
}

function ScoreBar({ label, score, feedback }: { label: string; score: number; feedback?: string }) {
  const [open, setOpen] = useState(false);
  const color = score >= 80 ? "bg-green-500" : score >= 60 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="space-y-1">
      <div
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => feedback && setOpen(!open)}
      >
        <span className="text-sm text-slate-600 w-40 shrink-0">{label}</span>
        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${score}%` }} />
        </div>
        <span className="text-sm font-semibold text-slate-700 w-8 text-right">{score}</span>
        {feedback && (
          <span className="text-slate-400 group-hover:text-slate-600">
            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        )}
      </div>
      {open && feedback && (
        <div className="ml-44 text-sm text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-100">
          {feedback}
        </div>
      )}
    </div>
  );
}

export default function AnalyzePage() {
  const [form, setForm] = useState({ title: "", rep_name: "", call_type: "Discovery", transcript: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.transcript.trim().split(/\s+/).length < 20) {
      toast.error("Please paste a longer transcript (at least 20 words)");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data);
      toast.success("Analysis complete!");
    } catch {
      toast.error("Failed to analyze. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Analyze a Call</h1>
        <p className="text-slate-500 text-sm mt-1">Paste your transcript and get AI coaching feedback in seconds</p>
      </div>

      {/* Form */}
      <form onSubmit={handleAnalyze} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Call Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Q1 Demo — Acme Corp"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Rep Name</label>
            <input
              value={form.rep_name}
              onChange={(e) => setForm({ ...form, rep_name: e.target.value })}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="John Smith"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Call Type</label>
            <select
              value={form.call_type}
              onChange={(e) => setForm({ ...form, call_type: e.target.value })}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {CALL_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Call Transcript *
          </label>
          <textarea
            required
            rows={8}
            value={form.transcript}
            onChange={(e) => setForm({ ...form, transcript: e.target.value })}
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            placeholder="Paste your call transcript here...

Rep: Hi, thanks for joining the call today! I wanted to walk you through how we help teams like yours...
Prospect: Sure, we've been looking at a few options...
Rep: Great! Can you tell me more about your current process?..."
          />
          {form.transcript && (
            <p className="text-xs text-slate-400 mt-1">
              {form.transcript.split(/\s+/).filter(Boolean).length} words
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              Analyzing your call... (15–30 seconds)
            </>
          ) : (
            "Analyze with AI Coach"
          )}
        </button>
      </form>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Score + Verdict */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <ScoreCircle score={result.overall_score} />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-800">Coach's Verdict</h2>
              <p className="text-slate-600 mt-2 leading-relaxed">{result.verdict}</p>
              <div className="flex gap-4 mt-3 text-sm text-slate-500">
                <span>{result.word_count} words</span>
                <span>{result.duration_estimate}</span>
              </div>
            </div>
          </div>

          {/* Score bars */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 space-y-4">
            <h2 className="font-semibold text-slate-700 mb-2">Criterion Scores</h2>
            <p className="text-xs text-slate-400 mb-4">Click any criterion to see detailed feedback</p>
            {CRITERIA.map((c) => (
              <ScoreBar
                key={c.key}
                label={c.label}
                score={result.scores?.[c.key] ?? 0}
                feedback={result.feedback?.[c.key]}
              />
            ))}
          </div>

          {/* Strengths + Improvements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-xl p-6 border border-green-100">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={20} className="text-green-600" />
                <h2 className="font-semibold text-green-800">Top Strengths</h2>
              </div>
              <ul className="space-y-2">
                {(result.strengths || []).map((s: string, i: number) => (
                  <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
              <div className="flex items-center gap-2 mb-4">
                <Target size={20} className="text-amber-600" />
                <h2 className="font-semibold text-amber-800">Areas to Improve</h2>
              </div>
              <ul className="space-y-2">
                {(result.improvements || []).map((s: string, i: number) => (
                  <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
