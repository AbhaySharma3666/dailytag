// src/components/tasks/mytask/DeleteButtonMy.jsx

import { Trash2 } from "lucide-react";

export default function DeleteButtonMy({ onDelete, disabled }) {
    return (
        <button
            onClick={onDelete}
            disabled={disabled}
            aria-disabled={disabled}
            className={`
                flex items-center gap-1.5
                px-3 py-2
                rounded-full
                text-sm font-medium
                border
                transition-all duration-200
                ${
                    disabled
                        ? `
                            bg-surface
                            text-muted
                            border-borderc
                            opacity-50
                            cursor-not-allowed
                          `
                        : `
                            bg-surface
                            text-accent-500
                            border-borderc
                            hover:bg-accent-500/10
                            hover:border-accent-500
                            active:scale-[0.97]
                          `
                }
            `}
        >
            <Trash2 size={14} />
            Delete
        </button>
    );
}
