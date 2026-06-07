import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineEnvelope, HiOutlineLockClosed } from "react-icons/hi2";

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

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const formData = new URLSearchParams();
            formData.append("username", email);
            formData.append("password", password);

            const res = await api.post(
                "/api/auth/login",
                formData,
                {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    }
                }
            );
            login(res.data.access_token);
            navigate("/");
        } catch (err) {
            setError("Invalid credentials. Please try again.");
            console.error(err);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-surface-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="mesh-bg" />
            <div className="orb orb-1 opacity-[0.08]" />
            <div className="orb orb-2 opacity-[0.06]" />
            <div className="orb orb-3" />

            {/* Floating shapes */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-accent-400/10 rounded-full animate-float-slow" />
            <div className="absolute bottom-1/3 right-1/4 w-20 h-20 border border-neon-cyan/10 rounded-2xl rotate-45 animate-float-delayed" />
            <div className="absolute top-1/3 right-1/3 w-16 h-16 border border-neon-pink/10 rounded-full animate-float" />

            <motion.div
                className="w-full max-w-md px-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Logo */}
                <motion.div className="text-center mb-10" variants={itemVariants}>
                    <motion.div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-400 to-neon-cyan flex items-center justify-center mx-auto shadow-glow-accent mb-5"
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                        <span className="text-white font-black text-2xl font-display">F</span>
                    </motion.div>
                    <h1 className="text-3xl font-extrabold text-white font-display">Welcome Back</h1>
                    <p className="text-sm text-white/30 mt-2">Sign in to your FinAI dashboard</p>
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
                            Email
                        </label>
                        <div className="relative group">
                            <HiOutlineEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-accent-400 transition-colors" />
                            <input
                                id="login-email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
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
                                id="login-password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="input-dark pl-12"
                                required
                            />
                        </div>
                    </motion.div>

                    <motion.button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full text-center disabled:opacity-50 font-display"
                        id="login-submit-btn"
                        variants={itemVariants}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Signing in...
                            </span>
                        ) : "Sign In"}
                    </motion.button>

                    <motion.p className="text-center text-sm text-white/30" variants={itemVariants}>
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-accent-300 hover:text-accent-200 font-semibold transition-colors">
                            Create one
                        </Link>
                    </motion.p>
                </motion.form>
            </motion.div>
        </div>
    );
}