import { useState } from "react";
import { motion } from "framer-motion";
import Modal from "../ui/Modal";
import api from "../../api/axios";
import { useToast } from "../../context/ToastContext";

const CATEGORIES = [
    "Food", "Transport", "Bills", "Shopping",
    "Entertainment", "Travel", "Healthcare", "Fitness", "Miscellaneous",
];

export default function AddBudgetModal({ isOpen, onClose, onSuccess }) {
    const [category, setCategory] = useState("Food");
    const [limit, setLimit] = useState("");
    const [period, setPeriod] = useState("monthly");
    const [loading, setLoading] = useState(false);
    const { addToast } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!limit || Number(limit) <= 0) {
            addToast("error", "Please enter a valid limit amount");
            return;
        }

        setLoading(true);
        try {
            await api.post("/api/budget", {
                category,
                limit: Number(limit),
                period
            });
            addToast("success", "Budget created successfully");
            setLimit("");
            onSuccess();
            onClose();
        } catch (error) {
            addToast("error", "Failed to create budget");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Budget" size="md">
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="select-dark"
                    >
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">Budget Limit (₹)</label>
                    <input
                        type="number"
                        min="1"
                        step="1"
                        value={limit}
                        onChange={(e) => setLimit(e.target.value)}
                        placeholder="e.g. 5000"
                        className="input-dark"
                        required
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">Period</label>
                    <select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        className="select-dark"
                    >
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                    </select>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-white/[0.04]">
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-ghost text-sm"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <motion.button
                        type="submit"
                        className="btn-primary text-sm font-display"
                        disabled={loading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {loading ? "Creating..." : "Create Budget"}
                    </motion.button>
                </div>
            </form>
        </Modal>
    );
}
