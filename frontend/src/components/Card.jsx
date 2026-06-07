import { motion } from "framer-motion";

const gradientClasses = [
    "stat-gradient-purple",
    "stat-gradient-cyan",
    "stat-gradient-pink",
    "stat-gradient-amber",
];

export default function Card({ title, value, icon: Icon, index = 0, subtitle, trend }) {
    const gradientClass = gradientClasses[index % gradientClasses.length];

    return (
        <motion.div
            className={`glass-card p-6 ${gradientClass} group`}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/35 mb-1 font-display">
                        {title}
                    </p>
                    <h3 className="text-3xl font-extrabold text-white tracking-tight tabular-nums font-display">
                        {value}
                    </h3>
                    {subtitle && (
                        <p className="text-xs text-white/25 mt-1">{subtitle}</p>
                    )}
                </div>

                {Icon && (
                    <div className="w-11 h-11 rounded-xl glass flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5 text-accent-300" />
                    </div>
                )}
            </div>

            {trend && (
                <div className="flex items-center gap-1.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        trend > 0 ? "text-neon-green bg-neon-green/10" : "text-neon-pink bg-neon-pink/10"
                    }`}>
                        {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
                    </span>
                    <span className="text-[10px] text-white/25">vs last month</span>
                </div>
            )}
        </motion.div>
    );
}