import React, { useEffect, useState } from 'react';

function getCategoryEmoji(category) {
    const map = {
        transport: "🚗",
        food: "🍕",
        bills: "📄",
        shopping: "🛍️",
        entertainment: "🎬",
        travel: "✈️",
        healthcare: "💊",
        income: "💰",
        fitness: "🏋️",
    };
    return map[(category || "").toLowerCase()] || "💳";
}

export default function BudgetCard({ category, limit, spent, period }) {
    const percentage = Math.min(100, Math.max(0, (spent / limit) * 100));
    const remaining = limit - spent;
    const [animatedPct, setAnimatedPct] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setAnimatedPct(percentage), 100);
        return () => clearTimeout(timer);
    }, [percentage]);

    let statusColor = '#10b981'; // emerald
    let statusText = 'On Track';
    let ringClass = 'stroke-emerald-500';
    let badgeClass = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';

    if (percentage > 90) {
        statusColor = '#ef4444'; // red
        statusText = 'Over Budget';
        ringClass = 'stroke-red-500';
        badgeClass = 'bg-red-500/10 text-red-400 border border-red-500/20';
    } else if (percentage > 75) {
        statusColor = '#f59e0b'; // amber
        statusText = 'Warning';
        ringClass = 'stroke-amber-500';
        badgeClass = 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
    }

    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (animatedPct / 100) * circumference;

    return (
        <div className="glass-card p-5 relative overflow-hidden group">
            {/* Background Gradient matching status */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at top right, ${statusColor}, transparent 70%)` }}
            />

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg group-hover:scale-110 transition-transform duration-300">
                        {getCategoryEmoji(category)}
                    </div>
                    <div>
                        <h3 className="font-bold text-white/90 font-display">{category}</h3>
                        <p className="text-[10px] text-white/35 uppercase tracking-wider font-display">{period}</p>
                    </div>
                </div>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${badgeClass}`}>
                    {percentage > 90 && (
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 mr-1.5 animate-pulse" />
                    )}
                    {statusText}
                </span>
            </div>

            <div className="flex items-center gap-6 relative z-10">
                <div className="relative w-20 h-20 flex-shrink-0">
                    {/* SVG Ring */}
                    <svg className="w-20 h-20 progress-ring-circle" viewBox="0 0 80 80">
                        {/* Track */}
                        <circle
                            className="stroke-white/10"
                            strokeWidth="6"
                            fill="transparent"
                            r={radius}
                            cx="40"
                            cy="40"
                        />
                        {/* Progress */}
                        <circle
                            className={`${ringClass} transition-all duration-1000 ease-out`}
                            strokeWidth="6"
                            strokeLinecap="round"
                            fill="transparent"
                            r={radius}
                            cx="40"
                            cy="40"
                            style={{
                                strokeDasharray: circumference,
                                strokeDashoffset: strokeDashoffset
                            }}
                        />
                    </svg>
                    {/* Inner Text */}
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-sm font-bold text-white tabular-nums font-display">{Math.round(percentage)}%</span>
                    </div>
                </div>

                <div className="flex-1 space-y-2.5">
                    <div>
                        <p className="text-xs text-white/35 mb-0.5 font-display">Spent</p>
                        <p className="text-sm font-bold text-white tabular-nums">
                            ₹{spent.toLocaleString('en-IN')}
                            <span className="text-white/25 font-medium text-xs ml-1">
                                / ₹{limit.toLocaleString('en-IN')}
                            </span>
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-white/35 mb-0.5 font-display">Remaining</p>
                        <p className={`text-sm font-bold ${remaining < 0 ? 'text-red-400' : 'text-emerald-400'} tabular-nums`}>
                            {remaining < 0 ? '-' : ''}₹{Math.abs(remaining).toLocaleString('en-IN')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
