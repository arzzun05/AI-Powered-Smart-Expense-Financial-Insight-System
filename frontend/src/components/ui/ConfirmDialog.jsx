import { motion } from "framer-motion";
import Modal from "./Modal";
import {
  HiOutlineExclamationTriangle,
  HiOutlineTrash,
} from "react-icons/hi2";

const variantConfig = {
  danger: {
    icon: HiOutlineTrash,
    iconBg: "bg-danger-500/15",
    iconColor: "text-danger-400",
    btnClass: "btn-danger",
    defaultConfirmText: "Delete",
  },
  warning: {
    icon: HiOutlineExclamationTriangle,
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    btnClass: "btn-warning",
    defaultConfirmText: "Confirm",
  },
};

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText,
  cancelText = "Cancel",
  variant = "danger",
  loading = false,
}) {
  const config = variantConfig[variant] || variantConfig.danger;
  const Icon = config.icon;
  const finalConfirmText = confirmText || config.defaultConfirmText;

  const handleConfirm = () => {
    onConfirm?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center pb-2">
        {/* Icon */}
        <motion.div
          className={`w-14 h-14 rounded-2xl ${config.iconBg} flex items-center justify-center mb-5`}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
        >
          <Icon className={`w-7 h-7 ${config.iconColor}`} />
        </motion.div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2 tracking-tight font-display">
          {title}
        </h3>

        {/* Message */}
        <p className="text-sm text-white/50 leading-relaxed max-w-xs">
          {message}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-7 w-full">
          <motion.button
            onClick={onClose}
            className="btn-ghost flex-1 py-2.5 text-sm"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {cancelText}
          </motion.button>
          <motion.button
            onClick={handleConfirm}
            className={`${config.btnClass} flex-1 py-2.5 text-sm`}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing…
              </span>
            ) : (
              finalConfirmText
            )}
          </motion.button>
        </div>
      </div>
    </Modal>
  );
}
