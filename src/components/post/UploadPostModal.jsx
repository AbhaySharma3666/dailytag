import { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import UploadPostForm from "./UploadPostForm";
import { createPortal } from "react-dom";


export default function UploadPostModal({ open, onClose }) {
    const isMobile = window.innerWidth < 768;

    useEffect(() => {
        if (!open) return;

        const onEsc = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onEsc);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onEsc);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    const variants = isMobile ? mobileVariants : desktopVariants;

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-end md:items-center md:justify-center"
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/40 backdrop-blur-xs"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    />


                    {/* Modal */}
                    <motion.div
                        className="
                            relative
                            w-full md:max-w-3xl
                            max-h-[90vh]
                            overflow-y-auto
                            bg-page
                            md:rounded-card
                            rounded-t-2xl
                            shadow-xl
                        "
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={
                            isMobile
                                ? {
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 28,
                                    mass: 0.9,
                                }
                                : {
                                    duration: 0.25,
                                    ease: "easeOut",
                                }
                        }

                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-borderc">
                            <div>
                                <div className="text-lg font-semibold text-text">
                                    Create Post
                                </div>
                                <div className="text-sm text-muted">
                                    Add task details and publish
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-surface transition"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <UploadPostForm onSuccess={onClose} />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.getElementById("modal-root")
    );
}

/* Animations */
const desktopVariants = {
    hidden: { scale: 0.96, opacity: 0, y: 24 },
    visible: { scale: 1, opacity: 1, y: 0 },
    exit: { scale: 0.96, opacity: 0, y: 24 },
};

const mobileVariants = {
    hidden: { y: 80, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { y: 80, opacity: 0 },
};
