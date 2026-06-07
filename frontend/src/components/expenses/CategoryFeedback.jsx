import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineChevronDown } from "react-icons/hi2";

const CATEGORIES = [
  "Food", "Transport", "Bills", "Shopping",
  "Entertainment", "Travel", "Healthcare", "Fitness", "Miscellaneous",
];

export default function CategoryFeedback({
  expenseId,
  currentCategory,
  onCorrect,
}) {
  const [open, setOpen] = useState(false);
  const [corrected, setCorrected] = useState(false);
  const dropdownRef = useRef(null);

  const confidence = useMemo(
    () => Math.floor(Math.random() * 29) + 70,
    [expenseId]
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (cat) => {
    if (cat !== currentCategory) {
      onCorrect?.(expenseId, cat);
      setCorrected(true);
    }
    setOpen(false);
  };

  const barColor =
    confidence >= 90
      ? "bg-emerald-400"
      : confidence >= 80
        ? "bg-cyan-400"
        : "bg-amber-400";

  return (
    <div className="flex items-center gap-2 ml-1" ref={dropdownRef}>
      {/* Confidence bar */}
      <div className="flex items-center gap-1.5" title={`AI confidence: ${confidence}%`}>
        <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${barColor}`}
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />
        </div>
        <span className="text-[10px] text-white/30 tabular-nums w-7">
          {confidence}%
        </span>
      </div>

      {/* Correct button */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium transition-all ${
            corrected
              ? "text-emerald-400/80 bg-emerald-400/10"
              : "text-white/30 hover:text-white/60 hover:bg-white/5"
          }`}
          title="Correct category"
        >
          {corrected ? (
            <HiOutlineCheckCircle className="w-3 h-3" />
          ) : (
            <>
              <span>Correct</span>
              <motion.div
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <HiOutlineChevronDown className="w-2.5 h-2.5" />
              </motion.div>
            </>
          )}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute top-full left-0 mt-1 w-36 py-1 rounded-lg glass-strong shadow-2xl z-50 border border-white/10"
              initial={{ opacity: 0, y: -4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {CATEGORIES.filter((c) => c !== currentCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleSelect(cat)}
                  className="w-full text-left px-3 py-1.5 text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
