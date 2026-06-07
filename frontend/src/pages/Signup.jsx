import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineUser, HiOutlineEnvelope, HiOutlineLockClosed } from "react-icons/hi2";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Signup() {
    const nav = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await api.post("/api/auth/signup", form);
            nav("/login");
        } catch (err) {
            setError(err.response?.data?.detail || "Signup failed. Please try again.");
        }

        setLoading(false);
    };

    // Password strength
    const getPasswordStrength = () => {
        const p = form.password;
        if (!p) return { width: 0, color: "bg-white/10", label: "" };
        let score = 0;
        if (p.length >= 6) score++;
        if (p.length >= 10) score++;
        if (/[A-Z]/.test(p)) score++;
        if (/[0-9]/.test(p)) score++;
        if (/[^A-Za-z0-9]/.test(p)) score++;

        if (score <= 1) return { width: 20, color: "bg-red-500", label: "Weak" };
        if (score <= 2) return { width: 40, color: "bg-orange-500", label: "Fair" };
        if (score <= 3) return { width: 60, color: "bg-amber-500", label: "Good" };
        if (score <= 4) return { width: 80, color: "bg-emerald-400", label: "Strong" };
        return { width: 100, color: "bg-neon-green", label: "Excellent" };
    };

    const strength = getPasswordStrength();

    return (
        <div className="min-h-screen flex items-center justify-center bg-surface-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="mesh-bg" />
            <div className="orb orb-1 opacity-[0.08]" />
            <div className="orb orb-2 opacity-[0.06]" />
            <div className="orb orb-3" />

            {/* Floating shapes */}
            <div className="absolute top-1/4 right-1/4 w-28 h-28 border border-neon-pink/10 rounded-full animate-float-slow" />
            <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border border-accent-400/10 rounded-2xl rotate-12 animate-float-delayed" />

            <motion.div
                className="w-full max-w-md px-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Logo */}
                <motion.div className="text-center mb-10" variants={itemVariants}>
                    <motion.div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-400 to-neon-pink flex items-center justify-center mx-auto shadow-glow-pink mb-5"
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                        <span className="text-white font-black text-2xl font-display">F</span>
                    </motion.div>
                    <h1 className="text-3xl font-extrabold text-white font-display">Create Account</h1>
                    <p className="text-sm text-white/30 mt-2">Join FinAI and take control of your finances</p>
                </motion.div>

                {/* Form */}
                <motion.form onSubmit={submit} className="glass-card p-8 space-y-5 animated-border" variants={itemVariants}>
                    {error && (
                        <motion.div
                            className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-sm text-red-300"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <motion.div variants={itemVariants}>
                        <label className="text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 block font-display">
                            Full Name
                        </label>
                        <div className="relative group">
                            <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-accent-400 transition-colors" />
                            <input
                                id="signup-name"
                                type="text"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className="input-dark pl-12"
                                required
                            />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <label className="text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 block font-display">
                            Email
                        </label>
                        <div className="relative group">
                            <HiOutlineEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-accent-400 transition-colors" />
                            <input
                                id="signup-email"
                                type="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className="input-dark pl-12"
                                required
                            />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <label className="text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 block font-display">
                            Password
                        </label>
                        <div className="relative group">
                            <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-accent-400 transition-colors" />
                            <input
                                id="signup-password"
                                type="password"
                                placeholder="••••••••"
                                value={form.password}
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                className="input-dark pl-12"
                                required
                            />
                        </div>
                        {/* Password Strength Bar */}
                        {form.password && (
                            <div className="mt-2.5 flex items-center gap-2">
                                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full rounded-full ${strength.color}`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${strength.width}%` }}
                                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                    />
                                </div>
                                <span className="text-[10px] text-white/40 font-medium w-14 text-right">{strength.label}</span>
                            </div>
                        )}
                    </motion.div>

                    <motion.button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full text-center disabled:opacity-50 font-display"
                        id="signup-submit-btn"
                        variants={itemVariants}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Creating account...
                            </span>
                        ) : "Create Account"}
                    </motion.button>

                    <motion.p className="text-center text-sm text-white/30" variants={itemVariants}>
                        Already have an account?{" "}
                        <Link to="/login" className="text-accent-300 hover:text-accent-200 font-semibold transition-colors">
                            Sign in
                        </Link>
                    </motion.p>
                </motion.form>
            </motion.div>
        </div>
    );
}