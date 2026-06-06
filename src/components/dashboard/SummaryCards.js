"use client";
import { DollarSign, Receipt, TrendingUp } from "lucide-react";
import { SummaryCardSkeleton } from "../ui/Skeleton";

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

function Card({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="relative bg-[#0f0f13] border border-white/8 rounded-2xl p-5 overflow-hidden group hover:border-white/14 transition-colors">
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 ${accent}`} />
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2 rounded-xl bg-white/6 border border-white/8`}>
          <Icon className="w-4 h-4 text-white/70" />
        </div>
      </div>
      <p className="text-xs text-white/40 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
      {sub && <p className="text-xs text-white/30 mt-1">{sub}</p>}
    </div>
  );
}

export default function SummaryCards({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => <SummaryCardSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card
        icon={DollarSign}
        label="Total Expenses"
        value={fmt(summary?.totalExpenses)}
        accent="bg-violet-500"
      />
      <Card
        icon={Receipt}
        label="Total Transactions"
        value={summary?.totalTransactions || 0}
        sub="all time"
        accent="bg-blue-500"
      />
      <Card
        icon={TrendingUp}
        label="Largest Expense"
        value={fmt(summary?.largestExpense?.amount)}
        sub={summary?.largestExpense?.title || "—"}
        accent="bg-amber-500"
      />
    </div>
  );
}
