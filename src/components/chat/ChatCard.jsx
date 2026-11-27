import { Check } from "lucide-react";

export default function ChatCard({
    contact,
    currentUser,
    selected,
    onSelect,
    formatTime
}) {

    
    const isCreator = contact.creator?._id === currentUser?._id;

    const otherUser = isCreator
        ? contact.acceptedBy
        : contact.creator;

    const avatar = otherUser?.avatar;
    const name = otherUser?.fullName || "User";

    const initials = name
        .split(" ")
        .map(n => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const roleLabel = isCreator ? "POSTED" : "ACCEPTED";

    return (
        <div
            onClick={() => onSelect(contact)}
            className={`
                flex items-start gap-3 px-4 py-3
                cursor-pointer
                border-b border-borderc
                text-text
                transition-all duration-150
                hover:bg-surface
                ${selected ? "bg-surface border-l-4 border-primary-500 pl-[12px]" : ""}
            `}
        >

            {/* Avatar block */}
            <div className="flex flex-col items-center w-12 flex-shrink-0">

                {avatar ? (
                    <img
                        src={avatar}
                        alt={name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                ) : (
                    <div className="w-10 h-10 rounded-full bg-surface border border-button text-primary-500 flex items-center justify-center text-sm font-semibold">
                        {initials}
                    </div>
                )}

                <span className="text-[10px] text-muted mt-1 tracking-wide uppercase">
                    {roleLabel}
                </span>

            </div>

            {/* Content block */}
<div className="flex-1 min-w-0">

    <div className="flex items-center gap-2 font-medium text-sm truncate">

        <span className="truncate">
            {contact.title}
        </span>

        {contact.status === "COMPLETED" && (
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-money text-white shrink-0">
                <Check size={12} strokeWidth={3} />
            </span>
        )}

    </div>

    <p className="text-sm text-muted truncate mt-1">
        {contact.lastMessage?.message || "No messages yet"}
    </p>

</div>

            {/* Meta block */}
            <div className="flex flex-col items-end justify-between flex-shrink-0">

                <span className="text-xs text-muted">
                    {formatTime(contact.lastMessage?.createdAt)}
                </span>

                {contact.unreadCount > 0 && (
                    <span className="
                        bg-accent-500
                        text-white
                        text-xs
                        rounded-full
                        min-w-[18px]
                        h-[18px]
                        flex items-center justify-center
                        px-1 mt-2
                        ">
                        {contact.unreadCount}
                    </span>
                )}

            </div>

        </div>
    );
}