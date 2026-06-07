import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../context/ToastContext";
import {
    HiOutlinePaintBrush,
    HiOutlineBell,
    HiOutlineShieldCheck,
    HiOutlineCurrencyRupee,
    HiOutlineCheckCircle,
} from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const tabs = [
    { id: "appearance", label: "Appearance", icon: HiOutlinePaintBrush },
    { id: "notifications", label: "Notifications", icon: HiOutlineBell },
    { id: "privacy", label: "Privacy", icon: HiOutlineShieldCheck },
    { id: "currency", label: "Currency", icon: HiOutlineCurrencyRupee },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState("appearance");
    const [saved, setSaved] = useState(false);
    const { addToast } = useToast();

    const [settings, setSettings] = useState({
        theme: "dark",
        compactMode: false,
        emailNotifications: true,
        budgetAlerts: true,
        anomalyAlerts: true,
        weeklyDigest: false,
        shareAnalytics: false,
        twoFactor: false,
        currency: "INR",
    });

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
        setSaved(false);
    };

    const handleSave = () => {
        addToast("success", "Settings saved successfully");
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const ToggleRow = ({ label, description, settingKey }) => (
        <div className="flex items-center justify-between py-4 border-b border-white/[0.03] last:border-b-0">
            <div>
                <p className="text-sm font-medium text-white/80">{label}</p>
                {description && <p className="text-xs text-white/30 mt-0.5">{description}</p>}
            </div>
            <input
                type="checkbox"
                className="toggle-switch"
                checked={settings[settingKey]}
                onChange={() => handleToggle(settingKey)}
            />
        </div>
    );

    return (
        <motion.div className="space-y-6 max-w-3xl" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div className="flex items-center justify-between" variants={itemVariants}>
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Settings</span></h1>
                    <p className="text-sm text-white/30 mt-1">Customize your dashboard experience</p>
                </div>
                <motion.button
                    onClick={handleSave}
                    className={`btn-primary text-sm px-5 py-2.5 flex items-center gap-2 font-display ${saved ? '!bg-emerald-600' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <AnimatePresence mode="wait">
                        {saved ? (
                            <motion.span key="saved" className="flex items-center gap-2" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                                <HiOutlineCheckCircle className="w-4 h-4" /> Saved!
                            </motion.span>
                        ) : (
                            <motion.span key="save" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                                Save Changes
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </motion.div>

            {/* Tabs */}
            <motion.div className="tab-list" variants={itemVariants}>
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            className={`tab flex items-center gap-2 ${activeTab === tab.id ? "tab-active" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <Icon className="w-4 h-4" />
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    );
                })}
            </motion.div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    className="glass-card p-6"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                    {activeTab === "appearance" && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1 font-display">Appearance</h3>
                            <p className="text-xs text-white/30 mb-6">Customize the look and feel</p>

                            <div className="mb-6">
                                <p className="text-sm font-medium text-white/70 mb-3">Theme</p>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: "dark", label: "Dark", colors: ["#0a0a15", "#1a1a2e", "#7c5cfc"] },
                                        { id: "midnight", label: "Midnight", colors: ["#0d1117", "#161b22", "#00e5ff"] },
                                        { id: "amoled", label: "AMOLED", colors: ["#000000", "#0a0a0a", "#ff3cac"] },
                                    ].map((theme) => (
                                        <motion.button
                                            key={theme.id}
                                            className={`p-4 rounded-xl border transition-all text-center ${
                                                settings.theme === theme.id
                                                    ? "border-accent-400/40 bg-accent-400/5 ring-2 ring-accent-400/20"
                                                    : "border-white/5 hover:border-white/10"
                                            }`}
                                            onClick={() => { setSettings(p => ({ ...p, theme: theme.id })); setSaved(false); }}
                                            whileHover={{ y: -2 }}
                                            whileTap={{ scale: 0.97 }}
                                        >
                                            <div className="flex gap-1.5 justify-center mb-3">
                                                {theme.colors.map((c, i) => (
                                                    <div key={i} className="w-5 h-5 rounded-full" style={{ background: c }} />
                                                ))}
                                            </div>
                                            <p className="text-xs font-semibold text-white/60">{theme.label}</p>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <ToggleRow label="Compact Mode" description="Reduce spacing for more content density" settingKey="compactMode" />
                        </div>
                    )}

                    {activeTab === "notifications" && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1 font-display">Notifications</h3>
                            <p className="text-xs text-white/30 mb-6">Control how you get notified</p>
                            <ToggleRow label="Email Notifications" description="Receive expense summaries via email" settingKey="emailNotifications" />
                            <ToggleRow label="Budget Alerts" description="Get alerted when approaching budget limits" settingKey="budgetAlerts" />
                            <ToggleRow label="Anomaly Alerts" description="Notify when unusual spending is detected" settingKey="anomalyAlerts" />
                            <ToggleRow label="Weekly Digest" description="Receive a weekly spending summary" settingKey="weeklyDigest" />
                        </div>
                    )}

                    {activeTab === "privacy" && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1 font-display">Privacy & Security</h3>
                            <p className="text-xs text-white/30 mb-6">Manage your data and security</p>
                            <ToggleRow label="Share Analytics" description="Help improve AI models with anonymized data" settingKey="shareAnalytics" />
                            <ToggleRow label="Two-Factor Authentication" description="Add an extra layer of security" settingKey="twoFactor" />
                        </div>
                    )}

                    {activeTab === "currency" && (
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1 font-display">Currency</h3>
                            <p className="text-xs text-white/30 mb-6">Set your display currency</p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[
                                    { id: "INR", symbol: "₹", label: "Indian Rupee" },
                                    { id: "USD", symbol: "$", label: "US Dollar" },
                                    { id: "EUR", symbol: "€", label: "Euro" },
                                    { id: "GBP", symbol: "£", label: "British Pound" },
                                ].map((c) => (
                                    <motion.button
                                        key={c.id}
                                        className={`p-4 rounded-xl border text-center transition-all ${
                                            settings.currency === c.id
                                                ? "border-accent-400/40 bg-accent-400/5 ring-2 ring-accent-400/20"
                                                : "border-white/5 hover:border-white/10"
                                        }`}
                                        onClick={() => { setSettings(p => ({ ...p, currency: c.id })); setSaved(false); }}
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        <p className="text-2xl font-bold text-white/80 mb-1 font-display">{c.symbol}</p>
                                        <p className="text-[10px] text-white/35 font-medium uppercase tracking-wider">{c.id}</p>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
}
