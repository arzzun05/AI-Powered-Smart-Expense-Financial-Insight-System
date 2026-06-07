import { motion } from "framer-motion";
import { HiOutlineInbox } from "react-icons/hi2";

export default function EmptyState({
  icon: IconComponent,
  title = "No data found",
  description = "There's nothing here yet.",
  actionLabel,
  onAction,
  className = "",
}) {
  const Icon = IconComponent || HiOutlineInbox;

  return (
    <motion.div
      className={`flex flex-col items-center justify-center text-center py-16 px-6 ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Icon container */}
      <motion.div
        className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Icon className="w-9 h-9 text-white/20" />
      </motion.div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white/80 mb-2 tracking-tight font-display">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/40 max-w-sm leading-relaxed mb-6">
        {description}
      </p>

      {/* Action button */}
      {actionLabel && onAction && (
        <motion.button
          onClick={onAction}
          className="btn-primary text-sm px-6 py-2.5 font-display"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  );
}
