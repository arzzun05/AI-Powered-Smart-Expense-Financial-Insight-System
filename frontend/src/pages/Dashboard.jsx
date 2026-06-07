import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/axios";
import { SkeletonKPI, SkeletonChart } from "../components/ui/Skeleton";
import {
    HiOutlineBanknotes,
    HiOutlineArrowTrendingUp,
    HiOutlineWallet,
    HiOutlineArrowTrendingDown
} from "react-icons/hi2";

import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    BarChart, Bar
} from "recharts";

const COLORS = [
    "#7c5cfc", "#00e5ff", "#ff3cac", "#39ff94",
    "#ffb347", "#bf5af2", "#ff6b6b", "#4ecdc4"
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 260, damping: 24 } }
};

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-strong rounded-xl px-4 py-3 shadow-card text-sm">
            {label && <p className="text-white/50 text-xs mb-1 font-semibold font-display">{label}</p>}
            {payload.map((p, i) => (
                <p key={i} className="font-semibold" style={{ color: p.color || p.fill }}>
                    {p.name}: ₹{Number(p.value).toLocaleString("en-IN")}
                </p>
            ))}
        </div>
    );
};

function getCategoryEmoji(category) {
    const map = {
        transport: "🚗", food: "🍕", bills: "📄", shopping: "🛍️",
        entertainment: "🎬", travel: "✈️", healthcare: "💊",
        income: "💰", fitness: "🏋️",
    };
    return map[(category || "").toLowerCase()] || "💳";
}

function AnimatedNumber({ value }) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        const duration = 1200;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutExpo
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setDisplay(Math.floor(ease * value));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setDisplay(value);
            }
        };
        requestAnimationFrame(animate);
    }, [value]);

    return <>₹{display.toLocaleString("en-IN")}</>;
}

const kpiConfig = [
    {
        key: "spend",
        label: "Total Spending",
        icon: HiOutlineBanknotes,
        iconColor: "text-accent-400",
        iconBg: "bg-accent-400/10",
        trendLabel: "vs last month",
        trendValue: "↓ 12.5%",
        trendColor: "bg-emerald-500/10 text-emerald-400",
        bgIcon: "text-accent-400",
    },
    {
        key: "avg",
        label: "Monthly Avg",
        icon: HiOutlineArrowTrendingUp,
        iconColor: "text-neon-cyan",
        iconBg: "bg-neon-cyan/10",
        trendLabel: "trend",
        trendValue: "↑ 4.2%",
        trendColor: "bg-red-500/10 text-red-400",
        bgIcon: "text-neon-cyan",
    },
    {
        key: "budget",
        label: "Budget Use",
        icon: HiOutlineWallet,
        iconColor: "text-neon-pink",
        iconBg: "bg-neon-pink/10",
        bgIcon: "text-neon-pink",
    },
    {
        key: "savings",
        label: "Savings Rate",
        icon: HiOutlineArrowTrendingDown,
        iconColor: "text-emerald-400",
        iconBg: "bg-emerald-500/10",
        bgIcon: "text-emerald-400",
    },
];

export default function Dashboard() {
    const [data, setData] = useState({
        analytics: null,
        expenses: [],
        forecast: null,
        budget: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get("/api/analytics"),
            api.get("/api/expenses"),
            api.get("/api/forecast"),
            api.get("/api/budget").catch(() => ({ data: [] }))
        ]).then(([analyticsRes, expensesRes, forecastRes, budgetRes]) => {
            setData({
                analytics: analyticsRes.data,
                expenses: expensesRes.data.slice(0, 5),
                forecast: forecastRes.data,
                budget: budgetRes.data || []
            });
            setLoading(false);
        }).catch(console.error);
    }, []);

    if (loading) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight font-display">
                        <span className="gradient-text">Overview</span>
                    </h1>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <SkeletonKPI count={4} />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    <div className="lg:col-span-2"><SkeletonChart /></div>
                    <div><SkeletonChart /></div>
                </div>
            </div>
        );
    }

    const { analytics, expenses, forecast, budget } = data;
    const totalSpend = analytics?.total || 0;
    const categoryCount = analytics?.categories?.length || 0;
    const avgPerCategory = categoryCount > 0 ? Math.round(totalSpend / categoryCount) : 0;

    const totalBudgetLimit = budget.reduce((sum, b) => sum + (Number(b.limit) || 0), 0);
    const totalBudgetSpent = budget.reduce((sum, b) => sum + (Number(b.spent) || 0), 0);
    const budgetUtilization = totalBudgetLimit > 0 ? (totalBudgetSpent / totalBudgetLimit) * 100 : 0;

    const trendData = analytics?.categories?.map((c) => ({
        name: c.name,
        amount: c.value,
        projected: c.value * (1 + (Math.random() * 0.3 - 0.1))
    })) || [];

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display">
                    <span className="gradient-text">Overview</span>
                </h1>
                <p className="text-sm text-white/30 mt-1">Your financial pulse at a glance</p>
            </motion.div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Total Spending */}
                <motion.div className="glass-card p-5 group relative" variants={itemVariants} whileHover={{ y: -3 }}>
                    <div className="absolute top-0 right-0 p-4 opacity-[0.06] group-hover:opacity-[0.12] transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-all duration-500">
                        <HiOutlineBanknotes className="w-24 h-24 text-accent-400" />
                    </div>
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center">
                            <HiOutlineBanknotes className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-semibold text-white/60 font-display">Total Spending</p>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-2 relative z-10 tabular-nums font-display">
                        <AnimatedNumber value={totalSpend} />
                    </h2>
                    <div className="flex items-center gap-2 relative z-10">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
                            ↓ 12.5%
                        </span>
                        <span className="text-xs text-white/25">vs last month</span>
                    </div>
                </motion.div>

                {/* Monthly Avg */}
                <motion.div className="glass-card p-5 group relative" variants={itemVariants} whileHover={{ y: -3 }}>
                    <div className="absolute top-0 right-0 p-4 opacity-[0.06] group-hover:opacity-[0.12] transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-all duration-500">
                        <HiOutlineArrowTrendingUp className="w-24 h-24 text-neon-cyan" />
                    </div>
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center">
                            <HiOutlineArrowTrendingUp className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-semibold text-white/60 font-display">Monthly Avg</p>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-2 relative z-10 tabular-nums font-display">
                        <AnimatedNumber value={avgPerCategory * 3} />
                    </h2>
                    <div className="flex items-center gap-2 relative z-10">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 font-semibold">
                            ↑ 4.2%
                        </span>
                        <span className="text-xs text-white/25">trend</span>
                    </div>
                </motion.div>

                {/* Budget Use */}
                <motion.div className="glass-card p-5 group relative" variants={itemVariants} whileHover={{ y: -3 }}>
                    <div className="absolute top-0 right-0 p-4 opacity-[0.06] group-hover:opacity-[0.12] transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-all duration-500">
                        <HiOutlineWallet className="w-24 h-24 text-neon-pink" />
                    </div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-neon-pink/10 text-neon-pink flex items-center justify-center">
                                <HiOutlineWallet className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-white/60 font-display">Budget Use</p>
                        </div>
                        <Link to="/budget" className="text-xs text-neon-pink hover:underline font-medium">View →</Link>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-2 relative z-10 tabular-nums font-display">
                        {budgetUtilization.toFixed(1)}%
                    </h2>
                    <div className="w-full h-1.5 bg-white/5 rounded-full mt-3 relative z-10 overflow-hidden">
                        <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-neon-pink to-accent-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, budgetUtilization)}%` }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                        />
                    </div>
                </motion.div>

                {/* Savings Rate */}
                <motion.div className="glass-card p-5 group relative" variants={itemVariants} whileHover={{ y: -3 }}>
                    <div className="absolute top-0 right-0 p-4 opacity-[0.06] group-hover:opacity-[0.12] transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-all duration-500">
                        <HiOutlineArrowTrendingDown className="w-24 h-24 text-emerald-400" />
                    </div>
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                            <HiOutlineArrowTrendingDown className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-semibold text-white/60 font-display">Savings Rate</p>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-2 relative z-10 tabular-nums font-display">
                        28.5%
                    </h2>
                    <div className="flex items-center gap-2 relative z-10">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
                            ✓ Excellent
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Spending Trend — Area Chart */}
                <motion.div className="lg:col-span-2 glass-card p-6" variants={itemVariants}>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-bold text-white font-display">Spending Overview</h3>
                            <p className="text-xs text-white/25 mt-0.5">Category breakdown vs projected</p>
                        </div>
                        <Link to="/analytics" className="text-xs text-accent-300 font-semibold hover:text-accent-200 transition-colors">Full Report →</Link>
                    </div>

                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={trendData}>
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,252,0.04)" vertical={false} />
                            <XAxis dataKey="name" tick={{ fill: "rgba(232,232,240,0.35)", fontSize: 11, fontFamily: "Inter" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "rgba(232,232,240,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="projected" stroke="#00e5ff" strokeWidth={1.5} strokeDasharray="5 5" fill="url(#colorProjected)" name="Projected" animationDuration={1500} />
                            <Area type="monotone" dataKey="amount" stroke="#7c5cfc" strokeWidth={2.5} fill="url(#colorAmount)" name="Actual" animationDuration={1200} />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Donut Chart */}
                <motion.div className="glass-card p-6 flex flex-col" variants={itemVariants}>
                    <h3 className="font-bold text-white mb-1 font-display">Top Categories</h3>
                    <p className="text-xs text-white/25 mb-2">Spending distribution</p>

                    <div className="flex-1 flex flex-col justify-center relative">
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={analytics?.categories || []}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={58}
                                    outerRadius={82}
                                    paddingAngle={4}
                                    strokeWidth={0}
                                    animationBegin={200}
                                    animationDuration={1200}
                                >
                                    {(analytics?.categories || []).map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <p className="text-[10px] text-white/30 uppercase tracking-wider font-display">Total</p>
                                <p className="text-lg font-bold text-white font-display">₹{(totalSpend/1000).toFixed(0)}k</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2.5 mt-3">
                        {(analytics?.categories || []).slice(0, 4).map((c, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                                <span className="text-[11px] text-white/50 truncate">{c.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Bar Chart */}
                <motion.div className="glass-card p-6" variants={itemVariants}>
                    <h3 className="font-bold text-white mb-1 font-display">Category Breakdown</h3>
                    <p className="text-xs text-white/25 mb-6">Value comparison</p>

                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={analytics?.categories || []} layout="vertical" margin={{ left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,92,252,0.04)" horizontal={true} vertical={false} />
                            <XAxis type="number" tick={{ fill: "rgba(232,232,240,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                            <YAxis type="category" dataKey="name" tick={{ fill: "rgba(232,232,240,0.6)", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.015)' }} />
                            <Bar dataKey="value" name="Spent" radius={[0, 6, 6, 0]} barSize={18} animationDuration={1200}>
                                {(analytics?.categories || []).map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} fillOpacity={0.85} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div className="glass-card p-6 flex flex-col" variants={itemVariants}>
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="font-bold text-white font-display">Recent Transactions</h3>
                            <p className="text-xs text-white/25 mt-0.5">Latest activity</p>
                        </div>
                        <Link to="/expenses" className="text-xs text-accent-300 hover:text-accent-200 transition-colors font-semibold">
                            View All →
                        </Link>
                    </div>

                    <div className="flex-1 flex flex-col gap-1">
                        {expenses.length === 0 ? (
                            <div className="text-center py-8 text-white/25 text-sm">No transactions yet</div>
                        ) : (
                            expenses.map((e, i) => (
                                <motion.div
                                    key={e.id || i}
                                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-all duration-200 border border-transparent hover:border-white/5 group"
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.06 }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg group-hover:scale-105 transition-transform" style={{ background: `${COLORS[i % COLORS.length]}12` }}>
                                            {getCategoryEmoji(e.category)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-white/85">{e.description}</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] text-white/35">{e.category}</span>
                                                <span className="text-[10px] text-white/15">•</span>
                                                <span className="text-[10px] text-white/35">
                                                    {e.date ? new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-sm font-bold text-white/85 tabular-nums">
                                        -₹{Number(e.amount).toLocaleString("en-IN")}
                                    </span>
                                </motion.div>
                            ))
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}