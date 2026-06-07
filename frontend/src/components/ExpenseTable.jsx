import { motion } from "framer-motion";
import {
    HiOutlinePencilSquare,
    HiOutlineTrash,
    HiChevronUp,
    HiChevronDown
} from "react-icons/hi2";
import CategoryFeedback from "./expenses/CategoryFeedback";

export default function ExpenseTable({
    expenses,
    onEdit,
    onDelete,
    onSelectChange,
    selectedIds,
    onSort,
    sortConfig
}) {
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            onSelectChange(expenses.map(exp => exp.id));
        } else {
            onSelectChange([]);
        }
    };

    const handleSelectOne = (id, checked) => {
        if (checked) {
            onSelectChange([...selectedIds, id]);
        } else {
            onSelectChange(selectedIds.filter(selectedId => selectedId !== id));
        }
    };

    const allSelected = expenses.length > 0 && selectedIds.length === expenses.length;

    const SortIcon = ({ field }) => {
        if (sortConfig.field !== field) return null;
        return (
            <motion.span
                initial={{ rotate: 0 }}
                animate={{ rotate: sortConfig.direction === 'desc' ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="inline-block ml-1"
            >
                <HiChevronUp className="inline w-3 h-3" />
            </motion.span>
        );
    };

    return (
        <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
                <table className="table-premium">
                    <thead>
                        <tr>
                            <th className="w-12 text-center">
                                <input
                                    type="checkbox"
                                    className="checkbox-dark"
                                    checked={allSelected}
                                    onChange={handleSelectAll}
                                />
                            </th>
                            <th
                                className="cursor-pointer hover:text-white/80 transition-colors select-none"
                                onClick={() => onSort('description')}
                            >
                                Description <SortIcon field="description" />
                            </th>
                            <th
                                className="cursor-pointer hover:text-white/80 transition-colors select-none"
                                onClick={() => onSort('category')}
                            >
                                Category <SortIcon field="category" />
                            </th>
                            <th
                                className="cursor-pointer hover:text-white/80 transition-colors text-right select-none"
                                onClick={() => onSort('amount')}
                            >
                                Amount <SortIcon field="amount" />
                            </th>
                            <th
                                className="cursor-pointer hover:text-white/80 transition-colors select-none"
                                onClick={() => onSort('date')}
                            >
                                Date <SortIcon field="date" />
                            </th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense, i) => {
                            const isSelected = selectedIds.includes(expense.id);
                            return (
                                <motion.tr
                                    key={expense.id}
                                    className={`group ${isSelected ? 'bg-accent-400/[0.03]' : ''}`}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.02, duration: 0.3 }}
                                >
                                    <td className="text-center">
                                        <input
                                            type="checkbox"
                                            className="checkbox-dark"
                                            checked={isSelected}
                                            onChange={(e) => handleSelectOne(expense.id, e.target.checked)}
                                        />
                                    </td>
                                    <td className="font-medium text-white/90">
                                        {expense.description}
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <span className={`badge badge-${(expense.category || "default").toLowerCase()}`}>
                                                {expense.category}
                                            </span>
                                            {/* AI Feedback UI */}
                                            <CategoryFeedback expenseId={expense.id} currentCategory={expense.category} />
                                        </div>
                                    </td>
                                    <td className="text-right font-bold text-white/90 tabular-nums">
                                        ₹{Number(expense.amount).toLocaleString("en-IN")}
                                    </td>
                                    <td className="text-white/50 text-sm tabular-nums">
                                        {new Date(expense.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>
                                    <td>
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                            <motion.button
                                                onClick={() => onEdit(expense)}
                                                className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                                                title="Edit"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <HiOutlinePencilSquare className="w-4 h-4" />
                                            </motion.button>
                                            <motion.button
                                                onClick={() => onDelete(expense.id)}
                                                className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                                                title="Delete"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <HiOutlineTrash className="w-4 h-4" />
                                            </motion.button>
                                        </div>
                                    </td>
                                </motion.tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}