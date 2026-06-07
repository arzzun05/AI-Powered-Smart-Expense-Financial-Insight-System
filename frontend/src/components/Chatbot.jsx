import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios";
import { HiOutlinePaperAirplane } from "react-icons/hi2";

const messageVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function Chatbot() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);
    const [loading, setLoading] = useState(false);
    const [inputFocused, setInputFocused] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chat, loading]);

    const send = async () => {
        if (!message.trim()) return;

        const userMessage = message;

        setChat(prev => [
            ...prev,
            { type: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const res = await api.post(
                "/api/chatbot",
                { message: userMessage }
            );

            setChat(prev => [
                ...prev,
                { type: "bot", text: res.data.response }
            ]);
        } catch (err) {
            setChat(prev => [
                ...prev,
                { type: "bot", text: "Sorry, I couldn't process that request. Please try again." }
            ]);
        }
        setLoading(false);
    };

    return (
        <div className="glass-card p-6 flex flex-col h-[600px]">
            {/* Chat Messages */}
            <div className="flex-1 overflow-auto mb-5 space-y-3 pr-2">
                {chat.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full gap-4 opacity-30">
                        <motion.div
                            className="text-5xl"
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            🤖
                        </motion.div>
                        <p className="text-sm text-white/60 font-display">Ask me anything about your finances</p>
                    </div>
                )}

                <AnimatePresence>
                    {chat.map((c, i) => (
                        <motion.div
                            key={i}
                            className={`flex ${c.type === "user" ? "justify-end" : "justify-start"}`}
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                            layout
                        >
                            <div
                                className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed ${
                                    c.type === "user"
                                        ? "bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-br-md shadow-glow-sm"
                                        : "glass text-white/80 rounded-bl-md"
                                }`}
                            >
                                <div className="whitespace-pre-wrap">{c.text}</div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {loading && (
                    <motion.div
                        className="flex justify-start"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="glass p-4 rounded-2xl rounded-bl-md flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <motion.span
                                    className="w-2 h-2 rounded-full bg-accent-400"
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                />
                                <motion.span
                                    className="w-2 h-2 rounded-full bg-accent-400"
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                                />
                                <motion.span
                                    className="w-2 h-2 rounded-full bg-accent-400"
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}

                <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className={`flex gap-3 transition-all duration-300 ${inputFocused ? 'ring-1 ring-accent-400/20 rounded-xl' : ''}`}>
                <input
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            send();
                        }
                    }}
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    placeholder="Ask financial questions..."
                    className="input-dark flex-1"
                />

                <motion.button
                    onClick={send}
                    disabled={loading || !message.trim()}
                    className="btn-primary px-5 flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.div
                        animate={message.trim() ? { rotate: 0, x: 0 } : { rotate: -45, x: -2 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                        <HiOutlinePaperAirplane className="w-4 h-4" />
                    </motion.div>
                    <span className="hidden sm:inline">Send</span>
                </motion.button>
            </div>
        </div>
    );
}