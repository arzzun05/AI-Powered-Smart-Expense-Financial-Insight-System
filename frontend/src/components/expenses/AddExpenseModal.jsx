import { useState } from "react";
import { motion } from "framer-motion";
import Modal from "../ui/Modal";
import { useToast } from "../../context/ToastContext";
import api from "../../api/axios";
import {
  HiOutlineCurrencyRupee,
  HiOutlineTag,
  HiOutlineCalendarDays,
  HiOutlinePencilSquare,
} from "react-icons/hi2";

const CATEGORIES = [
  "Food", "Transport", "Bills", "Shopping",
  "Entertainment", "Travel", "Healthcare", "Fitness", "Miscellaneous",
];

const initialForm = {
  description: "",
  amount: "",
  category: "",
  date: new Date().toISOString().split("T")[0],
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function AddExpenseModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = "Description is required";
    if (!form.amount || Number(form.amount) <= 0)
      errs.amount = "Amount must be greater than 0";
    if (!form.category) errs.category = "Category is required";
    if (!form.date) errs.date = "Date is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await api.post("/api/expenses/", {
        description: form.description.trim(),
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date,
      });
      addToast("success", "Expense added successfully");
      setForm(initialForm);
      setErrors({});
      onSuccess?.();
      onClose();
    } catch (err) {
      addToast("error", err?.response?.data?.detail || "Failed to add expense");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setForm(initialForm);
    setErrors({});
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add Expense" size="md">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Description */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible">
          <label className="flex items-center gap-2 text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">
            <HiOutlinePencilSquare className="w-4 h-4 text-accent-400" />
            Description
          </label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Groceries at FreshMart"
            className={`input-dark ${errors.description ? "!border-red-500/60" : ""}`}
            autoFocus
          />
          {errors.description && (
            <p className="text-red-400 text-xs mt-1.5">{errors.description}</p>
          )}
        </motion.div>

        {/* Amount */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: 0.05 }}>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">
            <HiOutlineCurrencyRupee className="w-4 h-4 text-emerald-400" />
            Amount (₹)
          </label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
            className={`input-dark ${errors.amount ? "!border-red-500/60" : ""}`}
          />
          {errors.amount && (
            <p className="text-red-400 text-xs mt-1.5">{errors.amount}</p>
          )}
        </motion.div>

        {/* Category */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">
            <HiOutlineTag className="w-4 h-4 text-neon-cyan" />
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`input-dark appearance-none cursor-pointer ${
              errors.category ? "!border-red-500/60" : ""
            } ${!form.category ? "text-white/30" : ""}`}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#0f0f1f] text-white">
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-400 text-xs mt-1.5">{errors.category}</p>
          )}
        </motion.div>

        {/* Date */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/35 uppercase tracking-wider mb-2 font-display">
            <HiOutlineCalendarDays className="w-4 h-4 text-neon-pink" />
            Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={`input-dark ${errors.date ? "!border-red-500/60" : ""}`}
          />
          {errors.date && (
            <p className="text-red-400 text-xs mt-1.5">{errors.date}</p>
          )}
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/[0.04]">
          <motion.button
            type="submit"
            disabled={submitting}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed font-display"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Adding...
              </>
            ) : (
              "Add Expense"
            )}
          </motion.button>
          <button
            type="button"
            onClick={handleClose}
            className="btn-ghost text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
