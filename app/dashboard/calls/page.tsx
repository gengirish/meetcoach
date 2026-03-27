"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/utils";
import { toast } from "sonner";
import { Trash2, ChevronDown, ChevronUp, CheckCircle2, Target } from "lucide-react";

const FILTERS = ["All", "Discovery", "Demo", "Cold Call", "Follow-up", "Renewal", "Negotiation", "QBR"];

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
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="absolute" width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="26" fill="none" stroke="#e2e8f0" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={`${(score / 100) * 163.4} 163.4`}
          strokeLinecap="round"
          transform="rotate(-90 32 32)"
        />
      </svg>
      <span className="font-bold text-base" style={{ color }}>
        {score}
      </span>
    </div>
  );
}

function CallCard({ call, onDelete }: { call: any; onDelete: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const toggleExpand = async () => {
    if (!expanded && !detail) {
      setLoadingDetail(true);
      try {
        const res = await fetch(`${API_URL}/api/calls/${call.id}`);
        const data = await res.json();
        setDetail(data);
      } catch {
        toast.error("Could not load details");
      } finally {
        setLoadingDetail(false);
      }
    }
    setExpanded(!expanded);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this call?")) return;
    try {
      await fetch(`${API_URL}/api/calls/${call.id}`, { method: "DELETE" });
      toast.success("Call deleted");
      onDelete();
    } catch {
      toast.error("Delete failed");
    }
  };

  const typeColor: Record<string, string> = {
    Discovery: "bg-blue-100 text-blue-700",
    Demo: "bg-purple-100 text-purple-700",
    "Cold Call": "bg-orange-100 text-orange-700",
    "Follow-up": "bg-teal-100 text-teal-700",
    Renewal: "bg-green-100 text-green-700",
    Negotiation: "bg-red-100 text-red-700",
    QBR: "bg-indigo-100 text-indigo-700",
    Other: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-5 flex items-start gap-4 cursor-pointer hover:bg-slate-50 transition-colors" onClick={toggleExpand}>
        <ScoreCircle score={call.overall_score} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-800 truncate">{call.title}</h3>
              <p className="text-sm text-slate-500">{call.rep_name}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor[call.call_type] || "bg-slate-100 text-slate-700"}`}>
                {call.call_type}
              </span>
              <button
                onClick={handleDelete}
                className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded"
              >
                <Trash2 size={15} />
              </button>
              {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>
          </div>
          {call.verdict && (
            <p className="text-sm text-slate-500 mt-1.5 line-clamp-2">{call.verdict}</p>
          )}
          <p className="text-xs text-slate-400 mt-1">{new Date(call.created_at).toLocaleDateString()}</p>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 p-5 bg-slate-50">
          {loadingDetail ? (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600" />
            </div>
          ) : detail ? (
            <div className="space-y-5">
              {/* Score bars */}
              <div className="space-y-3">
                {CRITERIA.map((c) => {
                  const score = detail.scores?.[c.key] ?? 0;
                  const color = score >= 80 ? "bg-green-500" : score >= 60 ? "bg-yellow-500" : "bg-red-500";
                  return (
                    <div key={c.key} className="flex items-center gap-3">
                      <span className="text-xs text-slate-500 w-36 shrink-0">{c.label}</span>
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className={`h-full ${color} rounded-full`} style={{ width: `${score}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-slate-600 w-6 text-right">{score}</span>
                    </div>
                  );
                })}
              </div>

              {/* Strengths + Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 size={16} className="text-green-600" />
                    <span className="text-sm font-semibold text-green-800">Strengths</span>
                  </div>
                  <ul className="space-y-1.5">
                    {(detail.strengths || []).map((s: string, i: number) => (
                      <li key={i} className="text-xs text-green-700 flex items-start gap-1.5">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Target size={16} className="text-amber-600" />
                    <span className="text-sm font-semibold text-amber-800">Improvements</span>
                  </div>
                  <ul className="space-y-1.5">
                    {(detail.improvements || []).map((s: string, i: number) => (
                      <li key={i} className="text-xs text-amber-700 flex items-start gap-1.5">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function CallsPage() {
  const [calls, setCalls] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const loadCalls = async () => {
    setLoading(true);
    const url = filter === "All"
      ? `${API_URL}/api/calls`
      : `${API_URL}/api/calls?call_type=${encodeURIComponent(filter)}`;
    const res = await fetch(url);
    const data = await res.json();
    setCalls(data);
    setLoading(false);
  };

  useEffect(() => { loadCalls(); }, [filter]);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Call Library</h1>
        <p className="text-slate-500 text-sm mt-1">{calls.length} call{calls.length !== 1 ? "s" : ""} analyzed</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
        </div>
      ) : calls.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg">No calls found</p>
          <p className="text-sm mt-1">Analyze a call to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {calls.map((c) => (
            <CallCard key={c.id} call={c} onDelete={loadCalls} />
          ))}
        </div>
      )}
    </div>
  );
}
