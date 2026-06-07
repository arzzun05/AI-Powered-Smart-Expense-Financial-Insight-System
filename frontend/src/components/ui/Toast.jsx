import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineInformationCircle,
  HiOutlineExclamationTriangle,
  HiOutlineXMark,
} from "react-icons/hi2";

const icons = {
  success: HiOutlineCheckCircle,
  error: HiOutlineXCircle,
  info: HiOutlineInformationCircle,
  warning: HiOutlineExclamationTriangle,
};

const iconColors = {
  success: "text-emerald-400",
  error: "text-danger-400",
  info: "text-accent-400",
  warning: "text-amber-400",
};

const toastVariants = {
  hidden: { opacity: 0, x: 60, scale: 0.9, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", damping: 22, stiffness: 280 },
  },
  exit: {
    opacity: 0,
    x: 80,
    scale: 0.9,
    filter: "blur(2px)",
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

function ToastProgressBar({ type, duration, createdAt }) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (duration <= 0) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - createdAt;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [duration, createdAt]);

  if (duration <= 0) return null;

  return (
    <div
      className={`toast-progress toast-progress-${type}`}
      style={{ width: `${progress}%`, transition: "width 50ms linear" }}
    />
  );
}

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-container">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || icons.info;
          return (
            <motion.div
              key={toast.id}
              layout
              variants={toastVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`toast toast-${toast.type}`}
            >
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.1 }}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${iconColors[toast.type] || iconColors.info}`}
                />
              </motion.div>
              <p className="flex-1 text-sm text-white/90 leading-snug">
                {toast.message}
              </p>
              <button
                onClick={() => removeToast(toast.id)}
                className="w-6 h-6 rounded-md flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-colors flex-shrink-0"
                aria-label="Dismiss toast"
              >
                <HiOutlineXMark className="w-4 h-4" />
              </button>

              <ToastProgressBar
                type={toast.type}
                duration={toast.duration}
                createdAt={toast.createdAt}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
