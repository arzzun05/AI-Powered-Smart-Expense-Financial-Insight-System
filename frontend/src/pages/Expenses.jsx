import { useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios";
import ExpenseTable from "../components/ExpenseTable";
import AddExpenseModal from "../components/expenses/AddExpenseModal";
import EditExpenseModal from "../components/expenses/EditExpenseModal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import { SkeletonTable } from "../components/ui/Skeleton";
import { useToast } from "../context/ToastContext";
import {
  HiOutlinePlus,
  HiOutlineMagnifyingGlass,
  HiOutlineFunnel,
  HiOutlineTrash,
  HiOutlineCreditCard,
  HiOutlineCloudArrowUp,
} from "react-icons/hi2";

const CATEGORIES = [
  "All", "Food", "Transport", "Bills", "Shopping",
  "Entertainment", "Travel", "Healthcare", "Fitness", "Miscellaneous",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 24 } }
};

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({ field: "date", direction: "desc" });
  const [selectedIds, setSelectedIds] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);

  const { addToast } = useToast();

  const fetchExpenses = useCallback(async () => {
    try {
      setError(null);
      const res = await api.get("/api/expenses");
      setExpenses(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError("Failed to load expenses");
      addToast("error", "Failed to load expenses");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredExpenses = useMemo(() => {
    let result = [...expenses];
    if (categoryFilter !== "All") result = result.filter((e) => e.category === categoryFilter);
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter((e) => e.description?.toLowerCase().includes(q) || e.category?.toLowerCase().includes(q));
    }
    result.sort((a, b) => {
      const { field, direction } = sortConfig;
      let aVal = a[field], bVal = b[field];
      if (field === "amount") { aVal = Number(aVal) || 0; bVal = Number(bVal) || 0; }
      else if (field === "date") { aVal = new Date(aVal || 0).getTime(); bVal = new Date(bVal || 0).getTime(); }
      else { aVal = (aVal || "").toString().toLowerCase(); bVal = (bVal || "").toString().toLowerCase(); }
      if (aVal < bVal) return direction === "asc" ? -1 : 1;
      if (aVal > bVal) return direction === "asc" ? 1 : -1;
      return 0;
    });
    return result;
  }, [expenses, categoryFilter, debouncedSearch, sortConfig]);

  const handleSort = (field) => {
    setSortConfig((prev) => ({ field, direction: prev.field === field && prev.direction === "asc" ? "desc" : "asc" }));
  };

  const handleEdit = (expense) => { setEditingExpense(expense); setShowEditModal(true); };
  const handleDeleteClick = (id) => { setDeletingId(id); setShowDeleteConfirm(true); };

  const handleDeleteConfirm = async () => {
    try { await api.delete(`/api/expenses/${deletingId}`); } catch {}
    setExpenses((prev) => prev.filter((e) => e.id !== deletingId));
    addToast("success", "Expense deleted successfully");
    setShowDeleteConfirm(false);
    setDeletingId(null);
    setSelectedIds((prev) => prev.filter((id) => id !== deletingId));
  };

  const handleBulkDeleteConfirm = async () => {
    try { await Promise.allSettled(selectedIds.map((id) => api.delete(`/api/expenses/${id}`))); } catch {}
    setExpenses((prev) => prev.filter((e) => !selectedIds.includes(e.id)));
    addToast("success", `${selectedIds.length} expense(s) deleted`);
    setSelectedIds([]);
    setShowBulkDeleteConfirm(false);
  };

  const handleSuccess = () => { fetchExpenses(); setSelectedIds([]); };
  const totalFiltered = filteredExpenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Expenses</span></h1>
            <p className="text-sm text-white/30 mt-1">Loading transactions...</p>
          </div>
        </div>
        <SkeletonTable />
      </div>
    );
  }

  if (error && expenses.length === 0) {
    return (
      <div className="space-y-6">
        <div><h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Expenses</span></h1></div>
        <EmptyState icon={HiOutlineCreditCard} title="Unable to load expenses" description={error} actionLabel="Try Again" onAction={fetchExpenses} />
      </div>
    );
  }

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" variants={itemVariants}>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Expenses</span></h1>
          <p className="text-sm text-white/30 mt-1">
            {filteredExpenses.length} transaction{filteredExpenses.length !== 1 ? "s" : ""}
            {categoryFilter !== "All" && ` in ${categoryFilter}`}
            {filteredExpenses.length > 0 && (
              <span className="ml-2 text-white/45 font-medium">· ₹{totalFiltered.toLocaleString("en-IN")} total</span>
            )}
          </p>
        </div>
        <motion.button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2 text-sm self-start sm:self-auto font-display"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <HiOutlinePlus className="w-4 h-4" />
          Add Expense
        </motion.button>
      </motion.div>

      {/* Filters Bar */}
      <motion.div className="flex flex-col sm:flex-row gap-3" variants={itemVariants}>
        <div className="relative flex-1 max-w-md group">
          <HiOutlineMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 group-focus-within:text-accent-400 transition-colors" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search expenses..." className="input-dark pl-10 text-sm" />
        </div>
        <div className="relative">
          <HiOutlineFunnel className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input-dark pl-10 pr-4 text-sm appearance-none cursor-pointer min-w-[160px]">
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#0f0f1f] text-white">{cat === "All" ? "All Categories" : cat}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Bulk Actions */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            className="glass-strong rounded-xl px-4 py-3 flex items-center justify-between"
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <span className="text-sm text-white/60">
              <span className="font-bold text-white">{selectedIds.length}</span> selected
            </span>
            <button
              onClick={() => setShowBulkDeleteConfirm(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-colors"
            >
              <HiOutlineTrash className="w-4 h-4" />
              Delete Selected
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <motion.div variants={itemVariants}>
        {expenses.length === 0 ? (
          <EmptyState icon={HiOutlineCloudArrowUp} title="No expenses yet" description="Upload a bank statement or add your first expense to get started with AI-powered insights." actionLabel="Add Expense" onAction={() => setShowAddModal(true)} />
        ) : filteredExpenses.length === 0 ? (
          <EmptyState icon={HiOutlineMagnifyingGlass} title="No matching expenses" description="Try adjusting your search or filter to find what you're looking for." />
        ) : (
          <ExpenseTable expenses={filteredExpenses} onEdit={handleEdit} onDelete={handleDeleteClick} onSelectChange={setSelectedIds} selectedIds={selectedIds} onSort={handleSort} sortConfig={sortConfig} />
        )}
      </motion.div>

      {/* Modals */}
      <AddExpenseModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onSuccess={handleSuccess} />
      <EditExpenseModal isOpen={showEditModal} onClose={() => { setShowEditModal(false); setEditingExpense(null); }} expense={editingExpense} onSuccess={handleSuccess} />
      <ConfirmDialog isOpen={showDeleteConfirm} onClose={() => { setShowDeleteConfirm(false); setDeletingId(null); }} onConfirm={handleDeleteConfirm} title="Delete Expense" message="Are you sure you want to delete this expense? This action cannot be undone." confirmText="Delete" variant="danger" />
      <ConfirmDialog isOpen={showBulkDeleteConfirm} onClose={() => setShowBulkDeleteConfirm(false)} onConfirm={handleBulkDeleteConfirm} title="Delete Selected Expenses" message={`Are you sure you want to delete ${selectedIds.length} expense(s)? This action cannot be undone.`} confirmText={`Delete ${selectedIds.length} Items`} variant="danger" />
    </motion.div>
  );
}