import { motion } from "framer-motion";
import Chatbot from "../components/Chatbot";
import { HiOutlineChatBubbleLeftRight, HiOutlineSparkles } from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

const quickPrompts = [
    "What are my top spending categories?",
    "How much did I spend on food this month?",
    "Am I within budget this month?",
    "What's my spending trend over the last 3 months?",
    "What subscriptions should I cancel?",
    "How can I save more money?",
];

export default function Assistant() {
    return (
        <motion.div className="space-y-6 max-w-4xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <div className="flex items-center gap-3 mb-1">
                    <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-400 flex items-center justify-center">
                        <HiOutlineChatBubbleLeftRight className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">AI Assistant</span></h1>
                        <p className="text-sm text-white/30">Your personal finance advisor, powered by AI</p>
                    </div>
                </div>
            </motion.div>

            {/* Quick Prompts */}
            <motion.div variants={itemVariants}>
                <div className="flex items-center gap-2 mb-3">
                    <HiOutlineSparkles className="w-4 h-4 text-accent-400/70" />
                    <p className="text-xs font-semibold text-white/35 uppercase tracking-wider font-display">Quick Prompts</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {quickPrompts.map((prompt, i) => (
                        <motion.button
                            key={i}
                            className="chip text-xs hover:text-accent-300"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            {prompt}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Chatbot />
            </motion.div>
        </motion.div>
    );
}