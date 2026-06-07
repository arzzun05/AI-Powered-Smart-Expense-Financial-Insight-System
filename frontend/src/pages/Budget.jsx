import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import BudgetCard from "../components/budget/BudgetCard";
import AddBudgetModal from "../components/budget/AddBudgetModal";
import Loading from "../components/Loading";
import EmptyState from "../components/ui/EmptyState";
import { HiOutlinePlus, HiOutlineCalculator, HiOutlineBanknotes, HiOutlineChartBar } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

export default function Budget() {
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    const fetchBudgets = () => {
        api.get("/api/budget")
            .then(r => { setBudgets(r.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchBudgets(); }, []);

    if (loading) return <Loading message="Loading budgets..." />;

    const totalLimit = budgets.reduce((s, b) => s + (Number(b.limit) || 0), 0);
    const totalSpent = budgets.reduce((s, b) => s + (Number(b.spent) || 0), 0);
    const totalRemaining = totalLimit - totalSpent;
    const overBudgetCount = budgets.filter(b => (Number(b.spent) || 0) > (Number(b.limit) || 0)).length;

    return (
        <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" variants={itemVariants}>
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Budget Manager</span></h1>
                    <p className="text-sm text-white/30 mt-1">{budgets.length} budget{budgets.length !== 1 ? "s" : ""} configured</p>
                </div>
                <motion.button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2 text-sm self-start sm:self-auto font-display"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <HiOutlinePlus className="w-4 h-4" />
                    New Budget
                </motion.button>
            </motion.div>

            {/* Summary Stats */}
            {budgets.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <motion.div className="glass-card p-5 stat-gradient-purple" variants={itemVariants} whileHover={{ y: -2 }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center">
                                <HiOutlineBanknotes className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-white/55 font-display">Total Budget</p>
                        </div>
                        <h3 className="text-2xl font-extrabold text-white tabular-nums font-display">₹{totalLimit.toLocaleString("en-IN")}</h3>
                    </motion.div>
                    <motion.div className="glass-card p-5 stat-gradient-cyan" variants={itemVariants} whileHover={{ y: -2 }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center">
                                <HiOutlineChartBar className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-white/55 font-display">Remaining</p>
                        </div>
                        <h3 className={`text-2xl font-extrabold tabular-nums font-display ${totalRemaining >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {totalRemaining < 0 ? '-' : ''}₹{Math.abs(totalRemaining).toLocaleString("en-IN")}
                        </h3>
                    </motion.div>
                    <motion.div className="glass-card p-5 stat-gradient-pink" variants={itemVariants} whileHover={{ y: -2 }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                                <HiOutlineCalculator className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-white/55 font-display">Over Budget</p>
                        </div>
                        <h3 className="text-2xl font-extrabold text-white font-display">{overBudgetCount} <span className="text-sm font-normal text-white/35">categories</span></h3>
                    </motion.div>
                </div>
            )}

            {/* Budget Cards */}
            {budgets.length === 0 ? (
                <motion.div variants={itemVariants}>
                    <EmptyState
                        icon={HiOutlineCalculator}
                        title="No budgets yet"
                        description="Create budgets to track and control your spending by category."
                        actionLabel="Create Budget"
                        onAction={() => setShowModal(true)}
                    />
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {budgets.map((b, i) => (
                        <motion.div key={b.id || i} variants={itemVariants}>
                            <BudgetCard
                                category={b.category}
                                limit={Number(b.limit) || 0}
                                spent={Number(b.spent) || 0}
                                period={b.period || "monthly"}
                            />
                        </motion.div>
                    ))}
                </div>
            )}

            <AddBudgetModal isOpen={showModal} onClose={() => setShowModal(false)} onSuccess={fetchBudgets} />
        </motion.div>
    );
}
