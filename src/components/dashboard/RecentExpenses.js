"use client";
import { Clock } from "lucide-react";
import { Skeleton } from "../ui/Skeleton";

const CATEGORY_COLORS = {
  Food: "text-emerald-400 bg-emerald-400/10",
  Transportation: "text-blue-400 bg-blue-400/10",
  Shopping: "text-pink-400 bg-pink-400/10",
  Bills: "text-amber-400 bg-amber-400/10",
  Entertainment: "text-violet-400 bg-violet-400/10",
  Other: "text-slate-400 bg-slate-400/10",
};

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

export default function RecentExpenses({ summary, loading }) {
  const items = summary?.recentExpenses || [];

  return (
    <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-5">
        <Clock className="w-4 h-4 text-white/30" />
        <p className="text-sm font-semibold text-white">Recent Expenses</p>
        <span className="ml-auto text-xs text-white/20">Last 5</span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0,1,2,3,4].map(i => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Skeleton className="w-8 h-8 rounded-lg" />
                <div><Skeleton className="h-3 w-28 mb-1.5" /><Skeleton className="h-2 w-16" /></div>
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="text-sm text-white/20 text-center py-8">No recent expenses</p>
      ) : (
        <div className="space-y-1">
          {items.map((e) => (
            <div key={e._id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/4 transition-colors">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${CATEGORY_COLORS[e.category] || "text-white/50 bg-white/6"}`}>
                {e.category?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{e.title}</p>
                <p className="text-xs text-white/30">{fmtDate(e.expenseDate)}</p>
              </div>
              <p className="text-sm font-semibold text-white shrink-0">{fmt(e.amount)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
