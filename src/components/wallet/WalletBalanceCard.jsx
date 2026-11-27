// src/components/wallet/WalletBalanceCard.jsx

import { Wallet, Plus } from "lucide-react";

export default function WalletBalanceCard({ balance, loading, onAddMoney }) {
    return (
        <div
            className="
                bg-page
                border border-borderc
                rounded-card
                px-5 py-4
                shadow-md
                flex items-center justify-between
                gap-4
            "
        >
            {/* ================= LEFT ================= */}
            <div className="flex items-center gap-3 min-w-0">
                {/* Icon */}
                <div
                    className="
                        w-11 h-11
                        rounded-full
                        bg-surface
                        border border-borderc
                        flex items-center justify-center
                        text-primary-500
                        shrink-0
                    "
                >
                    <Wallet size={18} />
                </div>

                {/* Balance */}
                <div className="min-w-0">
                    <p className="text-xs text-muted mb-0.5">
                        Wallet Balance
                    </p>

                    {loading ? (
                        <div className="h-7 w-28 bg-surface rounded animate-pulse" />
                    ) : (
                        <div className="flex items-center gap-1">
                            <span className="text-lg font-semibold text-money">
                                ₹{balance}
                            </span>
                            <span className="text-xs text-muted">
                                INR
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* ================= ACTION ================= */}
            <button
                onClick={onAddMoney}
                className="
                    flex items-center gap-1.5
                    px-4 py-2
                    rounded-full
                    text-sm font-semibold
                    bg-primary-500
                    text-white
                    border border-primary-500
                    transition-all
                    hover:bg-primary-400
                    active:scale-[0.97]
                "
            >
                <Plus size={14} />
                Add Money
            </button>
        </div>
    );
}
