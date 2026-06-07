import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import { HiOutlineBell, HiOutlineMagnifyingGlass } from "react-icons/hi2";

export default function Navbar() {
    const { logout } = useContext(AuthContext);
    const [searchFocused, setSearchFocused] = useState(false);
    const [greeting, setGreeting] = useState("");
    const [dateStr, setDateStr] = useState("");

    useEffect(() => {
        const now = new Date();
        const hour = now.getHours();
        setGreeting(hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening");
        setDateStr(now.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }));
    }, []);

    return (
        <header className="flex items-center justify-between mb-8">
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                <h2 className="text-2xl font-bold text-white font-display">{greeting} <span className="inline-block animate-float-slow">👋</span></h2>
                <p className="text-sm text-white/35 mt-0.5">{dateStr}</p>
            </motion.div>

            <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
                {/* Search Bar */}
                <div className={`relative hidden md:block transition-all duration-300 ease-out ${searchFocused ? 'w-80' : 'w-64'}`}>
                    <HiOutlineMagnifyingGlass className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${searchFocused ? 'text-accent-400' : 'text-white/25'}`} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        className="input-dark pl-10 pr-4 py-2.5 w-full text-sm"
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                    />
                </div>

                {/* Notifications */}
                <button className="relative w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white/5 transition-all duration-200 group">
                    <HiOutlineBell className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors" />
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-neon-pink" />
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-neon-pink animate-ping opacity-60" />
                </button>

                {/* Profile + Logout */}
                <button
                    onClick={logout}
                    className="flex items-center gap-2.5 btn-ghost text-sm group"
                >
                    <div className="relative">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-400 to-neon-pink flex items-center justify-center ring-2 ring-transparent group-hover:ring-accent-400/30 transition-all duration-300">
                            <span className="text-white text-xs font-bold">U</span>
                        </div>
                    </div>
                    <span className="hidden md:inline text-white/60 group-hover:text-white/90 transition-colors">Logout</span>
                </button>
            </motion.div>
        </header>
    );
}