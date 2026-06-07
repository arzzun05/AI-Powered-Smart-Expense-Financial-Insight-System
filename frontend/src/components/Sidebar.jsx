import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
    HiOutlineHome,
    HiOutlineCreditCard,
    HiOutlineChartBar,
    HiOutlineArrowTrendingUp,
    HiOutlineExclamationTriangle,
    HiOutlineLightBulb,
    HiOutlineChatBubbleLeftRight,
    HiOutlineCloudArrowUp,
    HiOutlineUser,
    HiOutlineCalculator,
    HiOutlineCog6Tooth,
    HiOutlineXMark
} from "react-icons/hi2";

const navItems = [
    { path: "/", label: "Dashboard", icon: HiOutlineHome },
    { path: "/expenses", label: "Expenses", icon: HiOutlineCreditCard },
    { path: "/budget", label: "Budget", icon: HiOutlineCalculator },
    { path: "/upload", label: "Upload", icon: HiOutlineCloudArrowUp },
    { path: "/analytics", label: "Analytics", icon: HiOutlineChartBar },
    { path: "/forecast", label: "Forecast", icon: HiOutlineArrowTrendingUp },
    { path: "/anomalies", label: "Anomalies", icon: HiOutlineExclamationTriangle },
    { path: "/insights", label: "Insights", icon: HiOutlineLightBulb },
    { path: "/assistant", label: "Assistant", icon: HiOutlineChatBubbleLeftRight },
];

const bottomItems = [
    { path: "/profile", label: "Profile", icon: HiOutlineUser },
    { path: "/settings", label: "Settings", icon: HiOutlineCog6Tooth },
];

export default function Sidebar({ className = "", onClose }) {
    const location = useLocation();

    return (
        <aside className={`w-[260px] min-h-screen glass-strong flex flex-col py-6 px-4 z-10 relative ${className}`}>
            {onClose && (
                <button onClick={onClose} className="absolute top-6 right-4 text-white/50 hover:text-white lg:hidden transition-colors">
                    <HiOutlineXMark className="w-6 h-6" />
                </button>
            )}

            {/* Logo */}
            <div className="flex items-center gap-3 px-3 mb-10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-neon-cyan flex items-center justify-center shadow-glow-md animate-pulse-glow">
                    <span className="text-white font-black text-lg font-display">F</span>
                </div>
                <div>
                    <h1 className="text-lg font-bold text-white tracking-tight font-display">FinAI</h1>
                    <p className="text-[9px] font-semibold text-accent-300/60 uppercase tracking-[0.2em]">Premium</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-0.5 overflow-y-auto pr-2">
                <div className="text-[9px] font-bold text-white/25 uppercase tracking-[0.15em] px-3 mb-2 mt-2 font-display">Menu</div>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={`sidebar-link ${isActive ? "active" : ""}`}
                        >
                            {/* Animated active indicator */}
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active-pill"
                                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-400/15 to-accent-400/5"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}
                            <Icon className="w-[18px] h-[18px] flex-shrink-0 sidebar-icon relative z-10" />
                            <span className="relative z-10">{item.label}</span>
                        </Link>
                    );
                })}

                <div className="text-[9px] font-bold text-white/25 uppercase tracking-[0.15em] px-3 mb-2 mt-6 font-display">Preferences</div>
                {bottomItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={`sidebar-link ${isActive ? "active" : ""}`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active-pill"
                                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-400/15 to-accent-400/5"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}
                            <Icon className="w-[18px] h-[18px] flex-shrink-0 sidebar-icon relative z-10" />
                            <span className="relative z-10">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Card */}
            <div className="mt-6 px-1">
                <div className="glass-card p-4 gradient-border">
                    <div className="flex items-center gap-2.5 mb-2">
                        <div className="relative">
                            <div className="w-2 h-2 rounded-full bg-neon-green" />
                            <div className="w-2 h-2 rounded-full bg-neon-green absolute inset-0 animate-ping opacity-50" />
                        </div>
                        <span className="text-xs font-semibold text-neon-green tracking-wide">AI Active</span>
                    </div>
                    <p className="text-[11px] text-white/35 leading-relaxed">
                        AI engine analyzing your spending patterns in real-time.
                    </p>
                </div>
            </div>
        </aside>
    );
}