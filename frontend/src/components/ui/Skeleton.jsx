export function SkeletonText({ lines = 3, className = "" }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton skeleton-text"
          style={{ width: i === lines - 1 ? "40%" : `${70 + Math.random() * 25}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = "" }) {
  return (
    <div className={`skeleton skeleton-card ${className}`} />
  );
}

export function SkeletonChart({ className = "" }) {
  return (
    <div className={`glass-card p-6 ${className}`}>
      <div className="skeleton skeleton-title mb-4" />
      <div className="skeleton skeleton-chart" />
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4, className = "" }) {
  return (
    <div className={`glass-card overflow-hidden ${className}`}>
      {/* Header row */}
      <div className="flex gap-4 px-5 py-4 border-b border-white/[0.04]">
        {Array.from({ length: cols }).map((_, i) => (
          <div
            key={i}
            className="skeleton"
            style={{ height: 10, width: `${100 / cols - 2}%`, borderRadius: 4 }}
          />
        ))}
      </div>
      {/* Body rows */}
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="flex gap-4 px-5 py-3.5 border-b border-white/[0.02]"
        >
          {Array.from({ length: cols }).map((_, c) => (
            <div
              key={c}
              className="skeleton"
              style={{
                height: 12,
                width: `${100 / cols - 2}%`,
                borderRadius: 4,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonKPI({ count = 4, className = "" }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${count} gap-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="skeleton" style={{ width: 40, height: 40, borderRadius: 12 }} />
            <div className="skeleton" style={{ width: 48, height: 12, borderRadius: 4 }} />
          </div>
          <div className="skeleton" style={{ width: "55%", height: 24, borderRadius: 6, marginBottom: 8 }} />
          <div className="skeleton" style={{ width: "75%", height: 10, borderRadius: 4 }} />
        </div>
      ))}
    </div>
  );
}

export function SkeletonAvatar({ size = 40, className = "" }) {
  return (
    <div className={`skeleton ${className}`} style={{ width: size, height: size, borderRadius: "50%" }} />
  );
}
