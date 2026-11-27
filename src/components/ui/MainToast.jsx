// src/components/ui/Toast.jsx
import { useEffect } from "react";

export default function MainToast({ message, type = "success", show, onClose }) {
    useEffect(() => {
        if (show) {
            const t = setTimeout(onClose, 2000); // auto-hide in 2 sec
            return () => clearTimeout(t);
        }
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div
                className={`px-4 py-2 rounded-lg shadow-lg text-white text-sm animate-slide-up
        ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
            >
                {message}
            </div>
        </div>
    );
}
