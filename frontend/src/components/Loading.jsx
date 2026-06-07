import { motion } from "framer-motion";

export default function Loading({ message = "Loading data..." }) {
    return (
        <div className="flex flex-col items-center justify-center py-24 gap-5">
            <div className="relative">
                <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-400 to-neon-cyan flex items-center justify-center"
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <span className="text-white font-black text-lg font-display">F</span>
                </motion.div>
                {/* Pulse rings */}
                <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-accent-400/30"
                    animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
                <motion.div
                    className="absolute inset-0 rounded-xl border-2 border-accent-400/20"
                    animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
                />
            </div>
            <p className="text-sm text-white/30 font-medium font-display">{message}</p>
        </div>
    );
}