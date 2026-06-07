import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios";
import { useToast } from "../context/ToastContext";
import {
    HiOutlineCloudArrowUp,
    HiOutlineDocument,
    HiOutlineCheckCircle,
    HiOutlineXMark,
    HiOutlineArrowPath
} from "react-icons/hi2";

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

export default function Upload() {
    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);
    const inputRef = useRef(null);
    const { addToast } = useToast();

    const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
    const handleDragLeave = () => setDragOver(false);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files[0];
        if (f && (f.name.endsWith(".csv") || f.name.endsWith(".xlsx") || f.name.endsWith(".xls"))) {
            setFile(f);
        } else {
            addToast("error", "Please upload a CSV or Excel file.");
        }
    };

    const handleFileSelect = (e) => {
        if (e.target.files[0]) setFile(e.target.files[0]);
    };

    const upload = async () => {
        if (!file) return;
        setUploading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await api.post("/api/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setResult(res.data);
            addToast("success", `${res.data.count || 0} expenses imported successfully`);
        } catch (err) {
            addToast("error", err.response?.data?.detail || "Upload failed");
        }

        setUploading(false);
    };

    const reset = () => { setFile(null); setResult(null); };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
        <motion.div className="space-y-6 max-w-3xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
                <h1 className="text-3xl font-extrabold tracking-tight font-display"><span className="gradient-text">Upload Expenses</span></h1>
                <p className="text-sm text-white/30 mt-1">Import bank statements for AI-powered categorization</p>
            </motion.div>

            <AnimatePresence mode="wait">
                {result ? (
                    /* Success State */
                    <motion.div
                        key="result"
                        className="glass-card p-10 text-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 250, damping: 25 }}
                    >
                        <motion.div
                            className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
                        >
                            <HiOutlineCheckCircle className="w-10 h-10 text-emerald-400" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-white mb-2 font-display">Upload Successful!</h3>
                        <p className="text-white/45 text-sm mb-2">
                            <span className="text-white font-semibold">{result.count || 0}</span> expenses imported from {file?.name}
                        </p>
                        {result.message && <p className="text-white/35 text-xs">{result.message}</p>}
                        <motion.button
                            onClick={reset}
                            className="btn-ghost mt-8 inline-flex items-center gap-2 text-sm"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <HiOutlineArrowPath className="w-4 h-4" />
                            Upload Another File
                        </motion.button>
                    </motion.div>
                ) : (
                    /* Upload Zone */
                    <motion.div
                        key="upload"
                        variants={itemVariants}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                    >
                        <div
                            className={`upload-zone py-16 px-6 text-center ${dragOver ? "drag-over" : ""}`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => inputRef.current?.click()}
                        >
                            <input ref={inputRef} type="file" className="hidden" accept=".csv,.xlsx,.xls" onChange={handleFileSelect} />

                            <motion.div
                                className="w-20 h-20 rounded-2xl bg-accent-400/8 flex items-center justify-center mx-auto mb-6"
                                animate={dragOver ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            >
                                <HiOutlineCloudArrowUp className={`w-10 h-10 transition-colors ${dragOver ? "text-accent-300" : "text-accent-400/50"}`} />
                            </motion.div>

                            <h3 className="text-lg font-bold text-white mb-2 font-display">
                                {dragOver ? "Release to upload" : "Drop your file here"}
                            </h3>
                            <p className="text-sm text-white/30 mb-4">
                                or <span className="text-accent-300 underline cursor-pointer">browse</span> to choose a file
                            </p>
                            <p className="text-xs text-white/20">Supports CSV, XLSX, XLS</p>
                        </div>

                        {/* File Preview */}
                        <AnimatePresence>
                            {file && (
                                <motion.div
                                    className="glass-card p-4 mt-4 flex items-center justify-between"
                                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                    animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                                            <HiOutlineDocument className="w-5 h-5 text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-white/85 truncate max-w-[200px] sm:max-w-none">{file.name}</p>
                                            <p className="text-[11px] text-white/35">{formatFileSize(file.size)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <motion.button
                                            onClick={(e) => { e.stopPropagation(); upload(); }}
                                            disabled={uploading}
                                            className="btn-primary text-sm px-5 py-2 flex items-center gap-2"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            {uploading ? (
                                                <>
                                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Processing...
                                                </>
                                            ) : "Upload"}
                                        </motion.button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
                                        >
                                            <HiOutlineXMark className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Instructions */}
            <motion.div className="glass-card p-6" variants={itemVariants}>
                <h3 className="font-bold text-white mb-4 font-display">How it works</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                        { step: "1", title: "Upload", desc: "Drop a CSV or Excel bank statement" },
                        { step: "2", title: "AI Processes", desc: "Our AI categorizes every transaction" },
                        { step: "3", title: "Insights", desc: "Get instant spending analytics" },
                    ].map((s, i) => (
                        <motion.div
                            key={i}
                            className="text-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + i * 0.15 }}
                        >
                            <div className="w-10 h-10 rounded-xl bg-accent-400/10 text-accent-300 flex items-center justify-center mx-auto mb-3 font-bold text-sm font-display">
                                {s.step}
                            </div>
                            <h4 className="text-sm font-semibold text-white/80 mb-1 font-display">{s.title}</h4>
                            <p className="text-xs text-white/35">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
