// src/components/public-tasks/TaskCard.jsx
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin, Clock } from "lucide-react";

export default function TaskCard({ task }) {
    const navigate = useNavigate();

    const handleAccept = () => {
        toast.error("You need to log in first");
        setTimeout(() => {
            navigate("/login");
        }, 800);
    };

    const creator = task.creatorId || {};
    const location = task.location || {};
    const category = task.category;
    const tags = Array.isArray(task.tags) ? task.tags.slice(0, 3) : [];
    const deadline = task.deadline
        ? new Date(task.deadline).toLocaleDateString()
        : "—";

    return (
        <div className="bg-page md:rounded-lg shadow-md p-4 text-text">
            <div className="flex flex-col h-full gap-3">

                {/* Header */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-surface border border-borderc flex 
                        items-center justify-center text-sm font-medium shrink-0">
                            {creator.fullName?.charAt(0)}
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{creator.fullName}</p>
                            {/* <p className="text-xs text-muted truncate">{creator.email}</p> */}
                            {/* Category */}
                            {category && (
                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="text-accent-500 font-medium">
                                        {category}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="text-md mr-2 font-semibold text-money shrink-0">
                        ₹ {task.amount}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-h-0 mr-12">
                    <h3 className="text-sm font-semibold leading-snug truncate">
                        {task.title}
                    </h3>

                    <p className="mt-1 text-sm text-muted line-clamp-2">
                        {task.description}
                    </p>
                </div>

                {/* Tags */}
                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 text-xs">
                        {tags.slice(0, 2).map((tag, i) => (
                            <span
                                key={i}
                                className="inline-flex items-baseline px-2 py-0.5 rounded-full bg-surface 
                                border border-borderc text-primary-400 text-xs"
                            >
                                <span className="leading-none">#</span>
                                <span className="leading-tight">{tag}</span>
                            </span>
                        ))}

                        {tags.length > 2 && (
                            <span className="text-muted font-medium text-xs">
                                +{tags.length - 2}
                            </span>
                        )}
                    </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted pt-2 border-t border-borderc">
                    <div className=" flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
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

                    <button
                        onClick={handleAccept}
                        className="text-sm mr-2 border border-glass py-1.25 px-2.5 bg-surface rounded-card shadow-md active:scale-95 font-medium text-primary-500 hover:opacity-90 transition shrink-0"
                    >
                        Accept
                    </button>
                </div>

            </div>
        </div>


    );
}
