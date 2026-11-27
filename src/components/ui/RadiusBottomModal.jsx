import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { X } from "lucide-react";


export default function RadiusBottomModal({ open, onClose, children }) {
    if (typeof window !== "undefined" && window.innerWidth >= 640) {
        return null; // desktop: don't render at all
    }

    return createPortal(
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Bottom Sheet */}
                    <motion.div
                        className="
                            fixed bottom-0 left-0 right-0 z-50
                            bg-page border-t border-borderc
                            rounded-t-2xl
                            px-5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+25px)]
                        "
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{
                            type: "spring",
                            damping: 28,
                            stiffness: 320,
                        }}
                    >
                        {/* Drag handle */}
                        <div className="w-10 h-1 bg-surface rounded-full mx-auto" />

                        {/* Header */}
                        <div className="flex items-center justify-end">
                            <button
                                onClick={onClose}
                                className="
                                    p-1 rounded-full 
                                    text-muted hover:text-text
                                    active:scale-90 transition
                                "
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="pb-1">
                            {children}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,

        document.getElementById("modal-root")
    );
}