"use client";
import { Search, SlidersHorizontal, X } from "lucide-react";

const CATEGORIES = ["Food", "Transportation", "Shopping", "Bills", "Entertainment", "Other"];
const SORTS = [
  { value: "", label: "Default" },
  { value: "asc", label: "Amount ↑" },
  { value: "desc", label: "Amount ↓" },
];

export default function SearchFilterBar({ filters, onChange }) {
  const set = (key, val) => onChange({ ...filters, [key]: val });
  const hasFilters = filters.search || filters.category || filters.startDate || filters.endDate || filters.sort;

  const clear = () =>
    onChange({ search: "", category: "", startDate: "", endDate: "", sort: "" });

  return (
    <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-4">
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={filters.search}
            onChange={(e) => set("search", e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-white placeholder-white/25 focus:outline-none focus:border-violet-500/60 transition-colors"
          />
        </div>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => set("category", e.target.value)}
          className="px-3 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-white/70 focus:outline-none focus:border-violet-500/60 transition-colors appearance-none min-w-36"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Date Range */}
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => set("startDate", e.target.value)}
          className="px-3 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-white/70 focus:outline-none focus:border-violet-500/60 transition-colors"
        />
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => set("endDate", e.target.value)}
          className="px-3 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-white/70 focus:outline-none focus:border-violet-500/60 transition-colors"
        />

        {/* Sort */}
        <select
          value={filters.sort}
          onChange={(e) => set("sort", e.target.value)}
          className="px-3 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-white/70 focus:outline-none focus:border-violet-500/60 transition-colors appearance-none"
        >
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        {hasFilters && (
          <button
            onClick={clear}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-white/40 hover:text-white border border-white/8 hover:border-white/20 rounded-xl transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>
    </div>
  );
}
