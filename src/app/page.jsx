"use client";
import { useState } from "react";
import { Plus, LayoutDashboard, Receipt } from "lucide-react";
import Link from "next/link";
import { useDashboard } from "../hooks/useExpenses";
import SummaryCards from "../components/dashboard/SummaryCards";
import ExpenseChart from "../components/dashboard/ExpenseChart";
import RecentExpenses from "../components/dashboard/RecentExpenses";

export default function Home() {
  const { summary, loading, error } = useDashboard();

  return (
    <div className="min-h-screen bg-[#080810]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/6 bg-[#080810]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
                <Receipt className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-semibold text-white">Spendly</span>
            </div>
            <nav className="hidden sm:flex items-center gap-1">
              <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/8 text-white">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </Link>
              <Link href="/expenses" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                <Receipt className="w-3.5 h-3.5" /> Expenses
              </Link>
            </nav>
          </div>
          <Link
            href="/expenses"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-medium text-white transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Expense
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        {/* Page Title */}
        <div>
          <h1 className="text-xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/30 mt-0.5">Your spending overview at a glance</p>
        </div>

        {error && (
          <div className="bg-red-500/8 border border-red-500/20 rounded-2xl px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <SummaryCards summary={summary} loading={loading} />
        <ExpenseChart summary={summary} loading={loading} />
        <RecentExpenses summary={summary} loading={loading} />
      </main>
    </div>
  );
}
