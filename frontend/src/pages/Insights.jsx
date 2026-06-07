import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import Loading from "../components/Loading";
import EmptyState from "../components/ui/EmptyState";
import { HiOutlineLightBulb, HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const priorityColors = {
    high: "text-red-400 bg-red-500/10 border-red-500/20",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

export default function Insights() {
    const [insights, setInsights] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/api/insights")
            .then(r => { setInsights(r.data?.insights || r.data || []); setLoading(false); })
            .catch(console.error);
    }, []);

    if (loading) return <Loading message="Generating AI insights..." />;

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">AI Insights</span></h1>
                <p className="text-sm text-white/30 mt-1">Personalized recommendations from AI analysis</p>
            </motion.div>

            {insights.length === 0 ? (
                <motion.div variants={itemVariants}>
                    <EmptyState
                        icon={HiOutlineLightBulb}
                        title="No insights yet"
                        description="Once you have enough data, the AI will provide personalized spending recommendations."
                    />
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {insights.map((insight, i) => {
                        const priority = (insight.priority || "medium").toLowerCase();
                        const colors = priorityColors[priority] || priorityColors.medium;
                        return (
                            <motion.div
                                key={i}
                                className="glass-card p-6 group"
                                variants={itemVariants}
                                whileHover={{ y: -3 }}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-accent-400/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <HiOutlineSparkles className="w-5 h-5 text-accent-300" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <h3 className="text-sm font-bold text-white/90 font-display">{insight.title || insight.category || "Insight"}</h3>
                                            {priority && (
                                                <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${colors}`}>
                                                    {priority}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-white/45 leading-relaxed mb-4">
                                            {insight.message || insight.description || insight.insight || JSON.stringify(insight)}
                                        </p>
                                        {insight.action && (
                                            <motion.button
                                                className="text-xs font-semibold text-accent-300 hover:text-accent-200 flex items-center gap-1.5 transition-colors group/btn"
                                                whileHover={{ x: 2 }}
                                            >
                                                {insight.action}
                                                <HiOutlineArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                                            </motion.button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </motion.div>
    );
}