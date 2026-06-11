export default function SkeletonLoader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-card animate-pulse">
          <div className="h-48 bg-slate-200" />
          <div className="p-5 space-y-3">
            <div className="h-4 bg-slate-200 rounded w-3/4" />
            <div className="h-3 bg-slate-200 rounded w-1/2" />
            <div className="h-3 bg-slate-200 rounded w-full" />
            <div className="flex justify-between pt-2">
              <div className="h-5 bg-slate-200 rounded w-20" />
              <div className="h-5 bg-slate-200 rounded w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
