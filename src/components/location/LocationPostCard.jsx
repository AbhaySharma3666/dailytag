import { useState, useRef, useEffect } from "react";
import { MapPin, X } from "lucide-react";
import LocationDisplay from "./LocationDisplay";
import LocationPicker from "./LocationPicker";
import { motion, AnimatePresence } from "framer-motion";


export default function LocationPostCard() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };

    const modalVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 24 } },
        exit: { opacity: 0, y: 40, scale: 0.96, transition: { duration: 0.2 } },
    };

    // Close on outside click
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);


    return (
        <>
            {/* 🔹 Location Trigger */}
            <div className="flex h-12 w-48" ref={ref}>
                <button onClick={() => setOpen(true)} className="hidden group md:flex items-center gap-2 pr-6 transition-all duration-200">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500/10">
                        <MapPin size={16} className="text-primary-500" />
                    </span>

                    <div className="flex flex-col text-left leading-tight">
                        <span className="text-xs text-muted">Location</span>
                        <span className="max-w-40 truncate text-sm font-semibold text-text">
                            <LocationDisplay />
                        </span>
                    </div>
                </button>

                <button onClick={() => setOpen(true)} className="flex md:hidden items-center ml-auto transition-all duration-200">
                    <span className="max-w-40 truncate text-sm font-semibold text-text">
                        <LocationDisplay />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500/10">
                        <MapPin size={16} className="text-primary-500" />
                    </span>
                </button>
            </div>

            {/* 🔹 Full Page Modal */}
            <AnimatePresence>
                {open && (
                    <motion.div className="fixed inset-0 z-100" initial="hidden" animate="visible" exit="hidden">
                        {/* Backdrop */}
                        <motion.div onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" variants={backdropVariants} />

                        {/* Modal Container */}
                        <div className="absolute inset-x-0 bottom-0 sm:inset-0 sm:flex sm:items-center sm:justify-center">
                            <motion.div
                                variants={modalVariants}
                                className="relative w-full sm:w-105 h-[90vh] bg-page rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden"
                            >

                                {/* Header */}
                                <div className="flex items-center justify-between px-4 py-3 border-b border-borderc">
                                    <div>
                                        <h4 className="text-sm font-semibold text-text">Select your location</h4>
                                        <p className="text-xs text-muted">Used to show nearby tasks</p>
                                    </div>

                                    <button onClick={() => setOpen(false)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-surface transition">
                                        <X size={16} />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="max-h-[calc(90vh-56px)] overflow-y-auto">
                                    <LocationPicker onClose={() => setOpen(false)} />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );



}
