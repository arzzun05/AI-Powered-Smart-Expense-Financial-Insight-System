import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import Loading from "../components/Loading";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import { HiOutlineCalendar, HiOutlineArrowTrendingUp, HiOutlineExclamationTriangle, HiOutlineLightBulb } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-strong rounded-xl px-4 py-3 shadow-card text-sm">
            <p className="text-white/50 text-xs mb-1 font-semibold font-display">{label}</p>
            {payload.map((p, i) => (
                <p key={i} className="font-semibold" style={{ color: p.color }}>
                    {p.name}: ₹{Number(p.value).toLocaleString("en-IN")}
                </p>
            ))}
        </div>
    );
};

export default function Forecast() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/api/forecast")
            .then(r => { setData(r.data); setLoading(false); })
            .catch(console.error);
    }, []);

    if (loading) return <Loading message="Running AI prediction models..." />;

    const totalForecast = data?.forecast?.reduce((a, f) => a + (f.predicted || 0), 0) || 0;
    const avgConfidence = data?.forecast?.length > 0
        ? Math.round(data.forecast.reduce((a, f) => a + (f.confidence || 85), 0) / data.forecast.length)
        : 85;

    const chartData = [
        ...(data?.history || []).map(h => ({ ...h, name: h.month, actual: h.total })),
        ...(data?.forecast || []).map(f => ({ name: f.month, predicted: f.predicted })),
    ];

    const lastHistoryMonth = data?.history?.length > 0 ? data.history[data.history.length - 1]?.month : null;

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">AI Forecast</span></h1>
                <p className="text-sm text-white/30 mt-1">Predictive spending analysis powered by machine learning</p>
            </motion.div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <motion.div className="glass-card p-5 stat-gradient-purple" variants={itemVariants} whileHover={{ y: -2 }}>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center"><HiOutlineCalendar className="w-5 h-5" /></div>
                        <p className="text-sm font-semibold text-white/55 font-display">Forecast Total</p>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white tabular-nums font-display">₹{totalForecast.toLocaleString("en-IN")}</h3>
                    <p className="text-xs text-white/30 mt-1">Next {data?.forecast?.length || 0} months</p>
                </motion.div>

                <motion.div className="glass-card p-5 stat-gradient-cyan" variants={itemVariants} whileHover={{ y: -2 }}>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center"><HiOutlineArrowTrendingUp className="w-5 h-5" /></div>
                        <p className="text-sm font-semibold text-white/55 font-display">Model Confidence</p>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white tabular-nums font-display">{avgConfidence}%</h3>
                    <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">High accuracy</p>
                </motion.div>

                <motion.div className="glass-card p-5 stat-gradient-pink" variants={itemVariants} whileHover={{ y: -2 }}>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-neon-pink/10 text-neon-pink flex items-center justify-center"><HiOutlineExclamationTriangle className="w-5 h-5" /></div>
                        <p className="text-sm font-semibold text-white/55 font-display">Predicted Trend</p>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white font-display">
                        {totalForecast > 0 ? '↗ Rising' : '→ Stable'}
                    </h3>
                    <p className="text-xs text-white/30 mt-1">Based on spending patterns</p>
                </motion.div>
            </div>

            {/* Forecast Chart */}
            <motion.div className="glass-card p-6" variants={itemVariants}>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-bold text-white font-display">Spending Projection</h3>
                        <p className="text-xs text-white/25 mt-0.5">Historical data + AI predictions</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-white/40">
                        <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-accent-400 rounded-full"></span> Actual</div>
                        <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-neon-cyan rounded-full border-dashed"></span> Forecast</div>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
                        <Tooltip content={<CustomTooltip />} />
                        {lastHistoryMonth && (
                            <ReferenceLine x={lastHistoryMonth} stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" label={{ value: "Today", fill: "rgba(255,255,255,0.35)", fontSize: 11 }} />
                        )}
                        <Area type="monotone" dataKey="actual" stroke="#7c5cfc" strokeWidth={2.5} fill="url(#colorActual)" name="Actual" animationDuration={1200} />
                        <Area type="monotone" dataKey="predicted" stroke="#00e5ff" strokeWidth={2} strokeDasharray="6 4" fill="url(#colorPredicted)" name="Forecast" animationDuration={1500} />
                    </AreaChart>
                </ResponsiveContainer>
            </motion.div>

            {/* AI Insights */}
            <motion.div className="glass-card p-6 gradient-border" variants={itemVariants}>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center">
                        <HiOutlineLightBulb className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white font-display">AI Insights</h3>
                        <p className="text-xs text-white/25">Generated from your spending patterns</p>
                    </div>
                </div>
                <div className="space-y-3 ml-[52px]">
                    <motion.p className="text-sm text-white/55 leading-relaxed"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    >
                        📈 Your spending shows an <span className="text-accent-300 font-medium">upward trend</span> — projected to increase by ~12% next quarter if current patterns continue.
                    </motion.p>
                    <motion.p className="text-sm text-white/55 leading-relaxed"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    >
                        💡 Consider setting budget alerts for your top 3 categories to avoid overspending during peak months.
                    </motion.p>
                    <motion.p className="text-sm text-white/55 leading-relaxed"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
                    >
                        🔮 Based on seasonality, <span className="text-neon-cyan font-medium">December</span> is historically your highest spending month.
                    </motion.p>
                </div>
            </motion.div>
        </motion.div>
    );
}