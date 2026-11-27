import { useNavigate } from "react-router-dom";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import { useChat } from "../../../context/ChatProvider";

import { normalizeTaskToContact } from "../../../utils/normalizeContact";

/*  STATUS BADGE  */
function StatusBadgeAssigned({ status }) {
    const map = {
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
        COMPLETED: `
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

/* ================= MAIN CARD ================= */
export default function TaskCardAssigned({ task }) {
    const navigate = useNavigate();
    const { selectContact } = useChat();

    const taskId = task._id;
    const creator = task.creatorId || {};
    const location = task.location || {};

    const deadline = task.deadline
        ? new Date(task.deadline).toLocaleDateString()
        : "—";

    /* ---------- Avatar initials (creator) ---------- */
    const initials = creator.fullName
        ? creator.fullName
            .split(" ")
            .map(n => n[0])
            .slice(0, 2)
            .join("")
        : "NA";

    /* ================= CHAT HANDLER ================= */
    function handleOpenChat() {
        const normalizedContact = normalizeTaskToContact(task);

        // ✅ Always pass correct shape
        selectContact(normalizedContact);

        navigate("/messages");
    }

    return (
        <div
            className="bg-page border border-borderc rounded-card p-5 pb-3 transition-all duration-300 shadow-md hover:shadow-lg flex flex-col gap-4 ">
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="shrink-0">
                        <div className="
                            w-11 h-11 rounded-full bg-main-gradient border border-glass flex items-center justify-center text-sm font-semibold text-white">
                            {initials}
                        </div>
                    </div>

                    {/* Title + creator */}
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold text-text truncate">
                            {task.title}
                        </h3>
                        <p className="text-xs text-muted truncate">
                            Posted by {creator.fullName || creator.email}
                        </p>
                    </div>
                </div>

                {/* Status */}
                <StatusBadgeAssigned status={task.status} />
            </div>

            {/* ================= DESCRIPTION ================= */}
            <p className="text-sm text-muted">
                {task.description}
            </p>

            {/* ================= META ================= */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                {location.city && (
                    <div className="flex items-center gap-1 max-w-65">
                        <MapPin size={13} className="shrink-0" />
                        <span className="truncate" title={`${location.fullAddress}, ${location.state}`}>
                            {location.fullAddress}, {location.state}
                        </span>
                    </div>
                )}

                <div className="flex items-center gap-1 whitespace-nowrap">
                    <Clock size={13} />
                    <span>Deadline: {deadline}</span>
                </div>
            </div>


            {/* ================= FOOTER ================= */}
            <div
                className="pt-2 flex items-center justify-end border-t border-borderc">
                <button
                    onClick={handleOpenChat}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-surface text-text border border-borderc transition hover:bg-primary-500 hover:text-white hover:border-primary-500 active:scale-[0.97]">
                    <MessageCircle size={15} />
                    Open Chat
                </button>
            </div>

        </div>
    );
}
