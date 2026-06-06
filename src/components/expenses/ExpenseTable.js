"use client";
import { Pencil, Trash2, PackageOpen } from "lucide-react";
import { TableRowSkeleton } from "../ui/Skeleton";

const CATEGORY_STYLES = {
  Food: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Transportation: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Shopping: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  Bills: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Entertainment: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  Other: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function ExpenseTable({ expenses, loading, onEdit, onDelete }) {
  return (
    <div className="bg-[#0f0f13] border border-white/8 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-white/6">
        <p className="text-sm font-semibold text-white">All Expenses</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/6">
              {["Title", "Category", "Amount", "Date", "Notes", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-white/30 uppercase tracking-widest">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/4">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} />)
            ) : expenses.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/4 flex items-center justify-center">
                      <PackageOpen className="w-6 h-6 text-white/15" />
                    </div>
                    <p className="text-sm text-white/25">
                      No expenses found. Add your first expense to start tracking spending.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              expenses.map((e) => (
                <tr key={e._id} className="hover:bg-white/3 transition-colors group">
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-white font-medium">{e.title}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${CATEGORY_STYLES[e.category] || "text-white/50 bg-white/5 border-white/10"}`}>
                      {e.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-semibold text-white tabular-nums">{fmt(e.amount)}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-white/50">{fmtDate(e.expenseDate)}</p>
                  </td>
                  <td className="px-4 py-3.5 max-w-48">
                    <p className="text-sm text-white/40 truncate">{e.notes || "—"}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEdit(e)}
                        className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/8 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(e)}
                        className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
