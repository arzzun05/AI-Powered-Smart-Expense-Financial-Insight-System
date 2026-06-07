import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import { SkeletonChart, SkeletonKPI } from "../components/ui/Skeleton";
import {
    PieChart, Pie, Cell, Tooltip, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, ResponsiveContainer,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    AreaChart, Area, Legend
} from "recharts";

const COLORS = ["#7c5cfc", "#00e5ff", "#ff3cac", "#39ff94", "#ffb347", "#bf5af2", "#ff6b6b", "#4ecdc4"];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-strong rounded-xl px-4 py-3 shadow-card text-sm z-50">
            {label && <p className="text-white/50 text-xs mb-2 font-semibold font-display">{label}</p>}
            <div className="space-y-1">
            {payload.map((p, i) => (
                <p key={i} className="font-semibold flex items-center justify-between gap-4" style={{ color: p.color || p.fill }}>
                    <span>{p.name}:</span>
                    <span>₹{Number(p.value).toLocaleString("en-IN")}</span>
                </p>
            ))}
            </div>
        </div>
    );
};

export default function Analytics() {
    const [data, setData] = useState({ analytics: null, trends: null });
    const [loading, setLoading] = useState(true);
    const [trendView, setTrendView] = useState("stacked");

    useEffect(() => {
        Promise.all([api.get("/api/analytics"), api.get("/api/analytics/trends")])
            .then(([a, t]) => { setData({ analytics: a.data, trends: t.data }); setLoading(false); })
            .catch(console.error);
    }, []);

    const heatmapData = useMemo(() => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        return weeks.map(w => ({ week: w, days: days.map(d => ({ day: d, val: Math.random() * 100 })) }));
    }, []);

    if (loading) return (
        <div className="space-y-6">
            <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Analytics</span></h1>
            <SkeletonKPI count={3} /><SkeletonChart />
        </div>
    );

    const { analytics, trends } = data;
    const categories = analytics?.categories || [];
    const total = analytics?.total || 0;
    const radarData = categories.map(c => ({ subject: c.name, value: c.value, fullMark: Math.max(...categories.map(x => x.value)) }));
    const sortedCats = [...categories].sort((a,b) => b.value - a.value);
    const topCat = sortedCats[0];
    const lowestCat = sortedCats[sortedCats.length - 1];

    const getHeatmapColor = (val) => {
        if (val > 80) return '#7c5cfc';
        if (val > 60) return 'rgba(124, 92, 252, 0.65)';
        if (val > 40) return 'rgba(124, 92, 252, 0.35)';
        if (val > 20) return 'rgba(124, 92, 252, 0.18)';
        return 'rgba(255, 255, 255, 0.04)';
    };

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Analytics Deep Dive</span></h1>
                <p className="text-sm text-white/30 mt-1">Comprehensive breakdown of your spending habits</p>
            </motion.div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <motion.div className="glass-card p-5 stat-gradient-purple border-l-4 border-l-accent-400" variants={itemVariants} whileHover={{ y: -2 }}>
                    <p className="text-[10px] text-white/35 uppercase tracking-wider font-bold font-display">Top Category</p>
                    <p className="text-2xl font-extrabold text-white mt-1 font-display">{topCat?.name || "—"}</p>
                    <p className="text-xs text-white/45 mt-1">₹{topCat?.value?.toLocaleString("en-IN") || 0} ({(total>0?topCat?.value/total*100:0).toFixed(0)}%)</p>
                </motion.div>
                <motion.div className="glass-card p-5 stat-gradient-cyan border-l-4 border-l-neon-cyan" variants={itemVariants} whileHover={{ y: -2 }}>
                    <p className="text-[10px] text-white/35 uppercase tracking-wider font-bold font-display">MoM Change</p>
                    <p className="text-2xl font-extrabold text-white mt-1 font-display">-8.4%</p>
                    <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">↓ Decreased spending</p>
                </motion.div>
                <motion.div className="glass-card p-5 stat-gradient-amber border-l-4 border-l-neon-amber" variants={itemVariants} whileHover={{ y: -2 }}>
                    <p className="text-[10px] text-white/35 uppercase tracking-wider font-bold font-display">Lowest Spend</p>
                    <p className="text-2xl font-extrabold text-white mt-1 font-display">{lowestCat?.name || "—"}</p>
                    <p className="text-xs text-white/45 mt-1">₹{lowestCat?.value?.toLocaleString("en-IN") || 0}</p>
                </motion.div>
            </div>

            {/* Trends */}
            <motion.div className="glass-card p-6" variants={itemVariants}>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-bold text-white font-display">Category Trends</h3>
                        <p className="text-xs text-white/25 mt-0.5">Historical monthly breakdown</p>
                    </div>
                    <div className="tab-list">
                        <button className={`tab ${trendView === 'stacked' ? 'tab-active' : ''}`} onClick={() => setTrendView('stacked')}>Stacked</button>
                        <button className={`tab ${trendView === 'lines' ? 'tab-active' : ''}`} onClick={() => setTrendView('lines')}>Overlay</button>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                    <AreaChart data={trends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px', color: 'rgba(255,255,255,0.5)' }} />
                        {categories.slice(0,5).map((c, i) => (
                            <Area key={c.name} type="monotone" dataKey={c.name} stackId={trendView === 'stacked' ? "1" : undefined} stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={trendView === 'stacked' ? 0.55 : 0.08} strokeWidth={2} animationDuration={1200} />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Heatmap */}
            <motion.div className="glass-card p-6" variants={itemVariants}>
                <h3 className="font-bold text-white mb-1 font-display">Spending Intensity Heatmap</h3>
                <p className="text-xs text-white/25 mb-6">When do you spend the most?</p>
                <div className="overflow-x-auto">
                    <div className="min-w-[600px]">
                        <div className="grid grid-cols-8 gap-2 mb-2">
                            <div className="text-xs text-white/25 font-medium text-right pr-4"></div>
                            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                                <div key={d} className="text-xs text-white/40 font-medium text-center font-display">{d}</div>
                            ))}
                        </div>
                        {heatmapData.map((w, wi) => (
                            <div key={w.week} className="grid grid-cols-8 gap-2 mb-2">
                                <div className="text-xs text-white/35 font-medium text-right pr-4 flex items-center justify-end">{w.week}</div>
                                {w.days.map((d, di) => (
                                    <motion.div
                                        key={d.day}
                                        className="h-10 rounded-lg transition-all duration-300 hover:ring-2 ring-white/20 group relative cursor-pointer"
                                        style={{ backgroundColor: getHeatmapColor(d.val) }}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: (wi * 7 + di) * 0.02 }}
                                    >
                                        <div className="absolute opacity-0 group-hover:opacity-100 bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-[10px] rounded whitespace-nowrap z-10 pointer-events-none transition-opacity backdrop-blur-sm">
                                            Intensity: {Math.round(d.val)}%
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center justify-end gap-2 mt-4 text-[10px] text-white/35">
                    <span>Less</span>
                    <div className="w-3 h-3 rounded-sm bg-white/5"></div>
                    <div className="w-3 h-3 rounded-sm bg-accent-400/20"></div>
                    <div className="w-3 h-3 rounded-sm bg-accent-400/60"></div>
                    <div className="w-3 h-3 rounded-sm bg-accent-400"></div>
                    <span>More</span>
                </div>
            </motion.div>

            {/* Radar + Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <motion.div className="glass-card p-6" variants={itemVariants}>
                    <h3 className="font-bold text-white mb-1 font-display">Category Radar</h3>
                    <p className="text-xs text-white/25 mb-6">Multi-dimensional view</p>
                    <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
                            <PolarGrid stroke="rgba(255,255,255,0.06)" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} />
                            <Radar name="Spending" dataKey="value" stroke="#00e5ff" fill="#00e5ff" fillOpacity={0.2} strokeWidth={2} animationDuration={1200} />
                            <Tooltip content={<CustomTooltip />} />
                        </RadarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="glass-card p-6" variants={itemVariants}>
                    <h3 className="font-bold text-white mb-1 font-display">Distribution</h3>
                    <p className="text-xs text-white/25 mb-6">Share of total spending</p>
                    <div className="space-y-4">
                        {categories.map((c, i) => {
                            const pct = total > 0 ? ((c.value / total) * 100).toFixed(1) : 0;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.06 }}
                                >
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-sm text-white/75 font-medium">{c.name}</span>
                                        <span className="text-sm font-bold text-white tabular-nums">{pct}%</span>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{ background: COLORS[i % COLORS.length] }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${pct}%` }}
                                            transition={{ duration: 0.8, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}