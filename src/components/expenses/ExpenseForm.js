"use client";
import { useState, useEffect } from "react";
import Modal from "../ui/Modal";

const CATEGORIES = ["Food", "Transportation", "Shopping", "Bills", "Entertainment", "Other"];
const EMPTY = { title: "", amount: "", category: "", expenseDate: "", notes: "" };

const Label = ({ children }) => (
  <label className="block text-xs text-white/40 uppercase tracking-widest mb-1.5">{children}</label>
);

const Input = ({ error, ...props }) => (
  <>
    <input
      {...props}
      className={`w-full px-3.5 py-2.5 bg-white/5 border rounded-xl text-sm text-white placeholder-white/20 focus:outline-none transition-colors ${
        error ? "border-red-500/60 focus:border-red-500" : "border-white/8 focus:border-violet-500/60"
      }`}
    />
    {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
  </>
);

export default function ExpenseForm({ isOpen, onClose, onSubmit, expense, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expense) {
      setForm({
        title: expense.title || "",
        amount: expense.amount || "",
        category: expense.category || "",
        expenseDate: expense.expenseDate?.slice(0, 10) || "",
        notes: expense.notes || "",
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [expense, isOpen]);

  const set = (k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = "Enter a valid amount";
    if (!form.category) e.category = "Select a category";
    if (!form.expenseDate) e.expenseDate = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await onSubmit({ ...form, amount: +form.amount });
  };

  const isEdit = !!expense;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? "Edit Expense" : "Add Expense"}>
      <div className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            placeholder="e.g. Lunch at café"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            error={errors.title}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Amount (₹)</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              error={errors.amount}
              min="0.01"
              step="0.01"
            />
          </div>
          <div>
            <Label>Category</Label>
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className={`w-full px-3.5 py-2.5 bg-white/5 border rounded-xl text-sm text-white focus:outline-none transition-colors appearance-none ${
                errors.category ? "border-red-500/60" : "border-white/8 focus:border-violet-500/60"
              }`}
            >
              <option value="">Select…</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-xs text-red-400 mt-1">{errors.category}</p>}
          </div>
        </div>

        <div>
          <Label>Expense Date</Label>
          <Input
            type="date"
            value={form.expenseDate}
            onChange={(e) => set("expenseDate", e.target.value)}
            error={errors.expenseDate}
          />
        </div>

        <div>
          <Label>Notes (optional)</Label>
          <textarea
            placeholder="Any additional notes..."
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            rows={2}
            className="w-full px-3.5 py-2.5 bg-white/5 border border-white/8 rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/60 transition-colors resize-none"
          />
        </div>

        <div className="flex gap-3 pt-1">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm text-white font-medium transition-colors disabled:opacity-50"
          >
            {loading ? (isEdit ? "Saving..." : "Adding...") : (isEdit ? "Save Changes" : "Add Expense")}
          </button>
        </div>
      </div>
    </Modal>
  );
}
