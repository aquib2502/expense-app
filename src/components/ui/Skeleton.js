export function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse bg-white/6 rounded-lg ${className}`} />
  );
}

export function SummaryCardSkeleton() {
  return (
    <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-5">
      <Skeleton className="h-4 w-28 mb-4" />
      <Skeleton className="h-8 w-36 mb-2" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-[#0f0f13] border border-white/8 rounded-2xl p-5">
      <Skeleton className="h-5 w-40 mb-6" />
      <Skeleton className="h-52 w-full" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <tr>
      {[40, 28, 20, 24, 32, 20].map((w, i) => (
        <td key={i} className="px-4 py-3.5">
          <Skeleton className={`h-4 w-${w}`} />
        </td>
      ))}
    </tr>
  );
}
