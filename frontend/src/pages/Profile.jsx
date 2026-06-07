import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import Loading from "../components/Loading";
import { HiOutlineUser, HiOutlineEnvelope, HiOutlineCalendarDays, HiOutlineShieldCheck, HiOutlineCreditCard, HiOutlineChartBar } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/api/auth/profile")
            .then(r => { setProfile(r.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <Loading message="Loading profile..." />;

    const user = profile || {};
    const initial = (user.name || user.email || "U").charAt(0).toUpperCase();

    const details = [
        { icon: HiOutlineUser, label: "Full Name", value: user.name || "Not set" },
        { icon: HiOutlineEnvelope, label: "Email", value: user.email || "Not set" },
        { icon: HiOutlineCalendarDays, label: "Member Since", value: user.created_at ? new Date(user.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—" },
        { icon: HiOutlineShieldCheck, label: "Account Status", value: "Active" },
    ];

    return (
        <motion.div className="space-y-6 max-w-2xl" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Profile</span></h1>
                <p className="text-sm text-white/30 mt-1">Your account details</p>
            </motion.div>

            {/* Avatar Section */}
            <motion.div className="glass-card p-8 flex flex-col items-center text-center" variants={itemVariants}>
                <motion.div
                    className="relative mb-5"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                >
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-400 via-neon-pink to-neon-cyan flex items-center justify-center shadow-glow-accent p-[3px]">
                        <div className="w-full h-full rounded-[14px] bg-surface-900 flex items-center justify-center">
                            <span className="text-3xl font-black text-white font-display">{initial}</span>
                        </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-surface-900 flex items-center justify-center">
                        <span className="text-[8px] text-white">✓</span>
                    </div>
                </motion.div>
                <h2 className="text-xl font-bold text-white font-display">{user.name || "User"}</h2>
                <p className="text-sm text-white/35">{user.email || ""}</p>
            </motion.div>

            {/* Details */}
            <motion.div className="glass-card overflow-hidden" variants={itemVariants}>
                <div className="px-6 py-4 border-b border-white/[0.04]">
                    <h3 className="font-semibold text-white font-display">Account Details</h3>
                </div>
                <div className="divide-y divide-white/[0.04]">
                    {details.map((d, i) => {
                        const Icon = d.icon;
                        return (
                            <motion.div
                                key={i}
                                className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.08 }}
                            >
                                <div className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-4 h-4 text-white/40" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-white/30 font-medium uppercase tracking-wider font-display">{d.label}</p>
                                    <p className="text-sm text-white/80 font-medium mt-0.5 truncate">{d.value}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Activity Summary */}
            <motion.div className="glass-card p-6" variants={itemVariants}>
                <h3 className="font-semibold text-white mb-5 font-display">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center">
                        <HiOutlineCreditCard className="w-5 h-5 text-accent-400 mx-auto mb-2" />
                        <p className="text-lg font-bold text-white tabular-nums font-display">—</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider font-display mt-1">Total Expenses</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center">
                        <HiOutlineChartBar className="w-5 h-5 text-neon-cyan mx-auto mb-2" />
                        <p className="text-lg font-bold text-white tabular-nums font-display">—</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider font-display mt-1">Budgets Set</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}