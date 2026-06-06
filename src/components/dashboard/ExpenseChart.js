"use client";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";
import { ChartSkeleton } from "../ui/Skeleton";

const COLORS = ["#818cf8", "#34d399", "#fb923c", "#f472b6", "#60a5fa", "#a78bfa"];

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a1a22] border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl">
      <p className="text-white/60 mb-0.5">{payload[0].name}</p>
      <p className="text-white font-semibold">{fmt(payload[0].value)}</p>
    </div>
  );
};

export default function ExpenseChart({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartSkeleton /><ChartSkeleton />
      </div>
    );
  }

  const pieData = (summary?.expensesByCategory || []).map((item) => ({
    name: item._id,
    value: item.totalAmount,
  }));

  const barData = (summary?.expensesByCategory || []).map((item) => ({
    category: item._id,
    amount: item.totalAmount,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Pie Chart */}
      <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-5">
        <p className="text-sm font-semibold text-white mb-1">Category Distribution</p>
        <p className="text-xs text-white/30 mb-5">Spending split by category</p>
        {pieData.length === 0 ? (
          <div className="h-52 flex items-center justify-center text-white/20 text-sm">No data</div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={6}
                formatter={(v) => <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{v}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Bar Chart */}
      <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-5">
        <p className="text-sm font-semibold text-white mb-1">Spending Analysis</p>
        <p className="text-xs text-white/30 mb-5">Total by category</p>
        {barData.length === 0 ? (
          <div className="h-52 flex items-center justify-center text-white/20 text-sm">No data</div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="category" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `₹${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="amount" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
