import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import Loading from "../components/Loading";
import EmptyState from "../components/ui/EmptyState";
import {
    ScatterChart, Scatter, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { HiOutlineExclamationTriangle, HiOutlineShieldExclamation, HiOutlineLightBulb } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0]?.payload;
    return (
        <div className="glass-strong rounded-xl px-4 py-3 shadow-card text-sm">
            <p className="font-semibold text-white text-sm mb-1">{d?.description || "Anomaly"}</p>
            <p className="text-xs text-white/50">Amount: <span className="text-white font-medium">₹{Number(d?.amount || 0).toLocaleString("en-IN")}</span></p>
            {d?.category && <p className="text-xs text-white/50">Category: <span className="text-white/70">{d.category}</span></p>}
        </div>
    );
};

export default function Anomalies() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/api/anomalies")
            .then(r => { setData(r.data); setLoading(false); })
            .catch(console.error);
    }, []);

    if (loading) return <Loading message="Scanning for anomalies..." />;
    if (!data) return null;

    const anomalies = data.anomalies || [];
    const insights = data.insights || data.insight;

    const scatterData = anomalies.map((a, i) => ({
        x: i + 1,
        y: Number(a.amount) || 0,
        amount: a.amount,
        description: a.description,
        category: a.category,
    }));

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Anomaly Detection</span></h1>
                <p className="text-sm text-white/30 mt-1">AI-flagged unusual transactions</p>
            </motion.div>

            {/* Alert Banner */}
            <motion.div
                className="glass-card p-5 border-l-4 border-l-red-500 stat-gradient-pink"
                variants={itemVariants}
                whileHover={{ y: -2 }}
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center flex-shrink-0">
                        <HiOutlineShieldExclamation className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white font-display">
                            {anomalies.length} Anomal{anomalies.length === 1 ? "y" : "ies"} Detected
                        </h3>
                        <p className="text-xs text-white/40 mt-0.5">These transactions deviate significantly from your usual spending patterns</p>
                    </div>
                </div>
            </motion.div>

            {/* Scatter Chart */}
            {scatterData.length > 0 && (
                <motion.div className="glass-card p-6" variants={itemVariants}>
                    <h3 className="font-bold text-white mb-1 font-display">Anomaly Distribution</h3>
                    <p className="text-xs text-white/25 mb-6">Transaction amount vs occurrence</p>
                    <ResponsiveContainer width="100%" height={300}>
                        <ScatterChart>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                            <XAxis dataKey="x" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} name="Index" />
                            <YAxis dataKey="y" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} name="Amount" tickFormatter={v => `₹${v/1000}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Scatter name="Anomalies" data={scatterData} animationDuration={1200}>
                                {scatterData.map((_, i) => (
                                    <Cell key={i} fill="#ff3cac" fillOpacity={0.75} r={8} />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                </motion.div>
            )}

            {/* Anomaly Cards */}
            {anomalies.length === 0 ? (
                <EmptyState icon={HiOutlineExclamationTriangle} title="No anomalies detected" description="Your spending patterns look normal. We'll alert you when something unusual appears." />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {anomalies.map((a, i) => (
                        <motion.div
                            key={i}
                            className="glass-card p-5 group cursor-default"
                            variants={itemVariants}
                            whileHover={{ y: -2, borderColor: "rgba(255,60,172,0.2)" }}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center">
                                        <HiOutlineExclamationTriangle className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white/85">{a.description}</p>
                                        <p className="text-[10px] text-white/35 mt-0.5">{a.category} • {a.date ? new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""}</p>
                                    </div>
                                </div>
                                <span className="text-lg font-bold text-red-400 tabular-nums font-display">
                                    ₹{Number(a.amount).toLocaleString("en-IN")}
                                </span>
                            </div>
                            {a.reason && (
                                <p className="text-xs text-white/40 leading-relaxed border-t border-white/5 pt-3">
                                    {a.reason}
                                </p>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}

            {/* AI Insights */}
            {insights && (
                <motion.div className="glass-card p-6 gradient-border" variants={itemVariants}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center">
                            <HiOutlineLightBulb className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white font-display">AI Analysis</h3>
                            <p className="text-xs text-white/25">Anomaly pattern summary</p>
                        </div>
                    </div>
                    <p className="text-sm text-white/55 leading-relaxed ml-[52px] whitespace-pre-line">{typeof insights === 'string' ? insights : JSON.stringify(insights)}</p>
                </motion.div>
            )}
        </motion.div>
    );
}