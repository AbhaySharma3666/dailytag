// src/components/wallet/WalletTransactionItem.jsx

export default function WalletTransactionItem({ txn }) {
    const isCredit = txn.type === "TOPUP";

    const createdAt = txn.createdAt
        ? new Date(txn.createdAt).toLocaleString()
        : "—";

    return (
        <div
            className="
                flex items-center justify-between
                py-3
                px-1
                border-b
                border-borderc
            "
        >
            {/* ================= LEFT ================= */}
            <div className="min-w-0">
                <p className="text-sm font-medium text-text truncate">
                    {txn.description || "Wallet transaction"}
                </p>

                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                    <span>{createdAt}</span>
                    <span className="opacity-40">•</span>
                    <span className="uppercase tracking-wide">
                        {txn.status}
                    </span>
                </div>
            </div>

            {/* ================= RIGHT ================= */}
            <div className="shrink-0 text-right">
                <div
                    className={`
                        text-sm font-semibold
                        ${isCredit ? "text-money" : "text-text"}
                    `}
                >
                    {isCredit ? "+" : "−"}₹{txn.amount}
                </div>

                <div className="text-[11px] text-muted">
                    {txn.currency || "INR"}
                </div>
            </div>
        </div>
    );
}
