// src/components/tasks/mytask/StatusBadgeMy.jsx

export default function StatusBadgeMy({ status }) {
    const map = {
        OPEN: `
            bg-surface
            text-text
            border border-borderc
        `,
        ACCEPTED: `
            bg-primary-400/10
            text-primary-500
            border border-primary-500/30
        `,
        IN_PROGRESS: `
            bg-accent-500/10
            text-accent-500
            border border-accent-500/30
        `,
        CONFIRMED: `
            bg-money/10
            text-money
            border border-money/30
        `,
        CANCELLED: `
            bg-accent-500/10
            text-accent-500
            border border-accent-500/30
            opacity-80
        `,
        DISPUTED: `
            bg-primary-500/10
            text-primary-500
            border border-primary-500/30
        `,
    };

    const cls = map[status] || `
        bg-surface
        text-muted
        border border-borderc
    `;

    return (
        <span
            className={`
                inline-flex items-center
                px-2.5 py-1
                rounded-full
                text-xs font-semibold
                whitespace-nowrap
                ${cls}
            `}
        >
            {status.replace("_", " ")}
        </span>
    );
}
