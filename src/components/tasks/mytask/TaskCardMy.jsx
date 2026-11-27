import { useNavigate } from "react-router-dom";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import StatusBadgeMy from "./StatusBadgeMy";
import DeleteButtonMy from "./DeleteButtonMy";

import { useChat } from "../../../context/ChatProvider";
import { normalizeTaskToContact } from "../../../utils/normalizeContact";

export default function TaskCardMy({ task, onDelete, deleting, exiting }) {
    const navigate = useNavigate();
    const { selectContact } = useChat();

    const creator = task.creatorId || {};
    const location = task.location || {};
    const category = task.category;
    const tags = Array.isArray(task.tags) ? task.tags.slice(0, 3) : [];

    const isOpen = task.status === "OPEN";

    function handleOpenChat() {
        const normalizedContact = normalizeTaskToContact(task);

        // ✅ Always pass correct shape
        selectContact(normalizedContact);

        navigate("/messages");
    }


    const deadline = task.deadline
        ? new Date(task.deadline).toLocaleDateString()
        : "—";

    /* ---------- Avatar initials ---------- */
    const initials = creator.fullName
        ? creator.fullName
            .split(" ")
            .map(w => w[0])
            .slice(0, 2)
            .join("")
        : "TK";

    return (
        <div
            className={`
                bg-page border border-borderc rounded-card
                p-4 pb-3 shadow-sm
                flex flex-col gap-3
                transition-all duration-300
                ${exiting ? "opacity-0 translate-x-4 scale-95" : "opacity-100"}
            `}
        >
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-main-gradient border border-glass flex items-center justify-center text-xs font-semibold text-white shrink-0
                    ">
                        {initials}
                    </div>

                    {/* Title */}
                    <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-text truncate">
                            {task.title}
                        </h3>

                        {/* ================= DESCRIPTION ================= */}
                        <p className="text-sm text-muted leading-snug">
                            {task.description}
                        </p>
                    </div>
                </div>

                <StatusBadgeMy status={task.status} />
            </div>



            {/* ================= TAGS ================= */}
            {(category || tags.length > 0) && (
                <div className="flex flex-wrap gap-1.5">
                    {category && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary-400/10 text-primary-500 border border-primary-500/20
                        ">
                            {category}
                        </span>
                    )}

                    {tags.map(tag => (
                        <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full text-[11px] bg-surface text-muted border border-borderc">
                            #{tag}
                        </span>
                    ))}
                </div>
            )}

            {/* ================= META ================= */}
            <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
                {location.city && (
                    <div className="flex items-center gap-1 max-w-60">
                        <MapPin size={12} />
                        <span className="truncate">
                            {location.fullAddress}, {location.state}
                        </span>
                    </div>
                )}

                <div className="flex items-center gap-1 whitespace-nowrap">
                    <Clock size={12} />
                    <span>{deadline}</span>
                </div>
            </div>

            {/* ================= FOOTER ================= */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-borderc">
                {!isOpen && (
                    <button
                        onClick={handleOpenChat}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-surface text-text border border-borderc transition hover:bg-primary-500 hover:text-white hover:border-primary-500 active:scale-95"
                    >
                        <MessageCircle size={14} />
                        View Chat
                    </button>
                )}

                {isOpen && (
                    <DeleteButtonMy onDelete={onDelete} />
                )}
            </div>
        </div>

    );
}
