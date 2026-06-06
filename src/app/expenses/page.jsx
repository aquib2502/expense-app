"use client";
import { useState } from "react";
import { Plus, LayoutDashboard, Receipt } from "lucide-react";
import Link from "next/link";
import { useExpenses } from "../../hooks/useExpenses";
import { useToast } from "../../components/ui/Toast";
import SearchFilterBar from "../../components/expenses/SearchFilterBar";
import ExpenseTable from "../../components/expenses/ExpenseTable";
import ExpenseForm from "../../components/expenses/ExpenseForm";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

const INIT_FILTERS = { search: "", category: "", startDate: "", endDate: "", sort: "" };

export default function ExpensesPage() {
  const toast = useToast();
  const [filters, setFilters] = useState(INIT_FILTERS);
  const { expenses, loading, error, createExpense, updateExpense, deleteExpense } = useExpenses(filters);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (editing) {
        await updateExpense(editing._id, data);
        toast("Expense updated successfully");
      } else {
        await createExpense(data);
        toast("Expense added successfully");
      }
      setFormOpen(false);
      setEditing(null);
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (expense) => {
    setEditing(expense);
    setFormOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteExpense(deleteTarget._id);
      toast("Expense deleted");
      setDeleteTarget(null);
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setDeleteLoading(false);
    }
  };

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
              <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </Link>
              <Link href="/expenses" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/8 text-white">
                <Receipt className="w-3.5 h-3.5" /> Expenses
              </Link>
            </nav>
          </div>
          <button
            onClick={() => { setEditing(null); setFormOpen(true); }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-medium text-white transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Expense
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Expenses</h1>
            <p className="text-sm text-white/30 mt-0.5">Manage and track all your spending</p>
          </div>
          {!loading && (
            <span className="text-xs text-white/20 border border-white/8 rounded-lg px-2.5 py-1">
              {expenses.length} records
            </span>
          )}
        </div>

        {error && (
          <div className="bg-red-500/8 border border-red-500/20 rounded-2xl px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <SearchFilterBar filters={filters} onChange={setFilters} />
        <ExpenseTable expenses={expenses} loading={loading} onEdit={handleEdit} onDelete={setDeleteTarget} />
      </main>

      <ExpenseForm
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null); }}
        onSubmit={handleSubmit}
        expense={editing}
        loading={formLoading}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete expense?"
        message={`"${deleteTarget?.title}" will be permanently removed.`}
        loading={deleteLoading}
      />
    </div>
  );
}
