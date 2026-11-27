// src/components/AcceptButtonPublic.jsx
export default function AcceptButtonPublic({
    onAccept,
    disabled = false,
    working = false,
}) {
    const isDisabled = disabled || working;

    return (
        <button
            onClick={onAccept}
            disabled={isDisabled}
            aria-disabled={isDisabled}
            className={`
                px-4 py-2 rounded-card text-sm font-semibold
                transition-all duration-200 shadow-sm border
                ${isDisabled
                    ? "bg-surface text-muted border-button opacity-60 cursor-not-allowed"
                    : "bg-primary-500 text-white border-primary-500 hover:bg-primary-400 active:scale-[0.97]"
                }
            `}
        >
            {working ? "Accepting..." : "Accept"}
        </button>
    );
}