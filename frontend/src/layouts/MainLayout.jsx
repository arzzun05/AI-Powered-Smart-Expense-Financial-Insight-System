import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { HiOutlineBars3 } from "react-icons/hi2";
import { motion, AnimatePresence } from "framer-motion";

export default function MainLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-surface-950 text-white relative overflow-hidden noise-overlay">
            {/* Animated mesh gradient background */}
            <div className="mesh-bg" />

            {/* Ambient orbs */}
            <div className="orb orb-1 opacity-[0.06]" />
            <div className="orb orb-2 opacity-[0.05]" />
            <div className="orb orb-3" />

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <Sidebar onClose={() => setSidebarOpen(false)} />
            </div>

            {/* Main Content */}
            <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 relative z-[1] overflow-y-auto h-screen max-w-full">
                {/* Mobile Header */}
                <div className="flex items-center gap-4 mb-6 lg:hidden">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 -ml-2 rounded-lg hover:bg-white/5 transition-colors"
                        aria-label="Open menu"
                    >
                        <HiOutlineBars3 className="w-6 h-6 text-white/70" />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-400 to-neon-cyan flex items-center justify-center shadow-glow-sm">
                            <span className="text-white font-black text-xs">F</span>
                        </div>
                        <h1 className="text-lg font-bold font-display gradient-text-static">FinAI</h1>
                    </div>
                </div>

                {/* Desktop Navbar */}
                <div className="hidden lg:block mb-6">
                    <Navbar />
                </div>

                {/* Page Content with transition */}
                <motion.div
                    className="page-enter flex-1 max-w-7xl mx-auto w-full"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
}