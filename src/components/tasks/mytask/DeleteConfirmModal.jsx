import { X } from "lucide-react";
import { createPortal } from "react-dom";


export default function DeleteConfirmModal({
    open,
    title = "Delete task?",
    description = "This action cannot be undone.",
    confirmText = "Delete",
    cancelText = "Cancel",
    loading,
    onConfirm,
    onClose,
}) {
    if (!open) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center px-4 md:px-0 justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                className="
                    relative z-10 w-full max-w-sm
                    bg-page border border-borderc
                    rounded-card shadow-lg
                    p-5 space-y-4
                    animate-scale-in
                    "
            >
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-text">
                        {title}
                    </h3>

                    <button
                        onClick={onClose}
                        className="text-muted hover:text-text"
                    >
                        <X size={16} />
                    </button>
                </div>

                <p className="text-sm text-muted">
                    {description}
                </p>

                <div className="flex justify-end gap-2 pt-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-1.5 text-sm rounded-full border border-borderc hover:bg-surface"
                    >
                        {cancelText}
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="
                            px-4 py-1.5 text-sm rounded-full
                            bg-red-500 text-white
                            hover:bg-red-600
                            disabled:opacity-60
                            "
                    >
                        {loading ? "Deleting..." : confirmText}
                    </button>
                </div>
            </div>
        </div>,
        document.getElementById("modal-root")
    );
}