// src/components/wallet/WalletTopupModal.jsx
import { useState } from 'react';
import { useWalletTopup } from '../../hooks/wallet/useWalletTopup';
import { createPortal } from "react-dom";

export default function WalletTopupModal({
    open,
    onClose,
    onSuccess
}) {
    const [amount, setAmount] = useState('');
    const { startTopup, loading, error } = useWalletTopup({
        onSuccess: () => {
            onSuccess();
            onClose();
        }
    });

    if (!open) return null;

    return createPortal(
        <div
            className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/40
        backdrop-blur-[2px]
    "
        >
            <div
                className="
            w-full max-w-sm
            bg-page
            border border-borderc
            rounded-card
            shadow-lg
        "
            >
                {/* ================= HEADER ================= */}
                <div
                    className="
                px-5 py-4
                border-b border-borderc
            "
                >
                    <h3 className="text-base font-semibold text-text">
                        Add Money to Wallet
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                        Enter the amount you want to add
                    </p>
                </div>

                {/* ================= BODY ================= */}
                <div className="px-5 py-4 space-y-4">
                    {/* Amount Input */}
                    <div>
                        <label className="block text-xs text-muted mb-1">
                            Amount (INR)
                        </label>

                        <input
                            type="number"
                            placeholder="0"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="
                        w-full
                        px-3 py-2
                        rounded-md
                        bg-surface
                        border border-borderc
                        text-text
                        placeholder:text-muted
                        focus:outline-none
                        focus:border-primary-500
                    "
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <div
                            className="
                        text-xs
                        text-accent-500
                        bg-surface
                        border border-borderc
                        rounded-md
                        px-3 py-2
                    "
                        >
                            {error}
                        </div>
                    )}
                </div>

                {/* ================= FOOTER ================= */}
                <div
                    className="
                px-5 py-4
                border-t border-borderc
                flex justify-end gap-2
            "
                >
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="
                    px-4 py-2
                    rounded-full
                    text-sm font-medium
                    bg-surface
                    text-text
                    border border-borderc
                    transition
                    hover:bg-surface/80
                    disabled:opacity-50
                "
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() => startTopup(Number(amount))}
                        disabled={loading}
                        className="
                    px-4 py-2
                    rounded-full
                    text-sm font-semibold
                    bg-primary-500
                    text-white
                    border border-primary-500
                    transition
                    hover:bg-primary-400
                    active:scale-[0.97]
                    disabled:opacity-50
                "
                    >
                        {loading ? "Processing…" : "Proceed"}
                    </button>
                </div>
            </div>
        </div>,
        document.getElementById("modal-root")
    );
}
