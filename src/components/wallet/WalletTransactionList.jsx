// src/components/wallet/WalletTransactionList.jsx

import { History } from "lucide-react";
import WalletTransactionItem from "./WalletTransactionItem";

export default function WalletTransactionList({
    transactions,
    loading,
    error
}) {
    return (
        <div
            className="
                bg-page
                border border-borderc
                rounded-card
                shadow-md
                overflow-hidden
            "
        >
            {/* ================= HEADER ================= */}
            <div
                className="
                    px-5 py-4
                    bg-surface
                    border-b border-borderc
                    flex items-center gap-2
                "
            >
                <div
                    className="
                        w-9 h-9
                        rounded-full
                        bg-main-gradient
                        flex items-center justify-center
                        text-white
                    "
                >
                    <History size={16} />
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-text">
                        Wallet Activity
                    </h3>
                    <p className="text-xs text-muted">
                        Recent balance movements
                    </p>
                </div>
            </div>

            {/* ================= CONTENT ================= */}
            <div className="p-5">
                {/* Loading */}
                {loading && (
                    <div className="space-y-4 animate-pulse">
                        <div className="h-4 w-1/3 bg-surface rounded" />
                        <div className="h-4 w-full bg-surface rounded" />
                        <div className="h-4 w-5/6 bg-surface rounded" />
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div
                        className="
                            bg-surface
                            border border-borderc
                            rounded-card
                            p-4
                            text-sm text-muted
                            text-center
                        "
                    >
                        Unable to load transactions right now.
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && transactions.length === 0 && (
                    <div
                        className="
                            text-center
                            py-10
                            space-y-2
                        "
                    >
                        <div
                            className="
                                w-12 h-12
                                mx-auto
                                rounded-full
                                bg-surface
                                border border-borderc
                                flex items-center justify-center
                                text-primary-500
                            "
                        >
                            <History size={18} />
                        </div>

                        <p className="text-sm font-medium text-text">
                            No transactions yet
                        </p>

                        <p className="text-xs text-muted">
                            Your wallet activity will appear here once you add
                            money or make payments.
                        </p>
                    </div>
                )}

                {/* List */}
                {!loading && !error && transactions.length > 0 && (
                    <div className="relative space-y-4">
                        {/* subtle timeline line */}
                        <div className="
                            absolute left-2 top-0 bottom-0
                            w-px bg-borderc
                            opacity-40
                        " />

                        {transactions.map((txn) => (
                            <WalletTransactionItem
                                key={txn._id}
                                txn={txn}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
