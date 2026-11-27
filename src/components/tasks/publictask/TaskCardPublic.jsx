import { MapPin, Clock, IndianRupee } from "lucide-react";

export default function TaskCardPublic({ task, children, isFading }) {
    const creator = task.creatorId || {};
    const location = task.location || {};
    const category = task.category;
    const tags = Array.isArray(task.tags) ? task.tags.slice(0, 3) : [];


    const deadline = task.deadline
        ? new Date(task.deadline).toLocaleDateString()
        : "—";

    /* ---------- Avatar initials ---------- */
    const initials = creator.fullName
        ? creator.fullName
            .split(" ")
            .map(n => n[0])
            .slice(0, 2)
            .join("")
        : "NA";

    return (
        <div
            className={`
                bg-page border border-borderc rounded-card px-5 pt-4 pb-2.5
                shadow-lg hover:shadow-xl
                transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                ${isFading
                    ? "opacity-0 -translate-y-3 scale-[0.98]"
                    : "opacity-100 translate-y-0 scale-100"}
    `}
        >
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="shrink-0">
                        <div className="w-11 h-11 rounded-full bg-main-gradient border border-glass flex items-center justify-center overflow-hidden text-sm font-semibold text-white">
                            {creator.avatar ? (
                                <img
                                    src={creator.avatar}
                                    alt="avatar"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                initials
                            )}
                        </div>
                    </div>

                    {/* Title + desc */}
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold text-text">
                            {task.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                            {task.description}
                        </p>
                    </div>
                </div>

                {/* Amount */}
                {task.amount && (
                    <div className="shrink-0 text-right">
                        <div className="flex items-center gap-1 text-money text-lg font-semibold">
                            <IndianRupee size={16} />
                            <span>{task.amount}</span>
                        </div>
                        <div className="text-xs text-muted">
                            {task.currency || "INR"}
                        </div>
                    </div>
                )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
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


            {/* ================= TAGS ================= */}
            {(category || tags.length > 0) && (
                <div className="mt-3 flex flex-wrap gap-2">
                    {category && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary-400/10 text-primary-500 border border-primary-500/20">
                            {category}
                        </span>
                    )}

                    {tags.map(tag => (
                        <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full text-xs bg-surface text-muted border border-borderc"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            )}

            {/* ================= FOOTER ================= */}
            <div className="mt-4 pt-2 flex items-center justify-between gap-4 border-t border-borderc">
                <div className="min-w-0">
                    <div className="text-xs text-muted">
                        Posted by
                    </div>
                    <div className="text-sm font-medium text-text truncate">
                        {creator.fullName || creator.email || "Unknown User"}
                    </div>
                    {creator.occupation && (
                        <div className="text-xs text-muted truncate">
                            {creator.occupation}
                        </div>
                    )}
                </div>

                {/* CTA slot */}
                <div className="shrink-0">
                    {children}
                </div>
            </div>
        </div>
    );
}
