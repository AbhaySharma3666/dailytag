import { ArrowLeft, Check } from "lucide-react";
import { useChat } from "../../context/ChatProvider";
import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";

export default function ChatHeader() {

    const navigate = useNavigate();

    const {
        selectedContact,
        typing,
        isAcceptedUser,
        isCompleted,
        completeCurrentTask,
    } = useChat();

    const { user } = useAuth();

    if (!selectedContact) return null;

    const isCreator = selectedContact.creator?._id === user?._id;

    const otherUser = isCreator
        ? selectedContact.acceptedBy
        : selectedContact.creator;

    const name = otherUser?.fullName || "User";
    const avatar = otherUser?.avatar;

    const initials = name
        ?.split(" ")
        ?.map((n) => n[0])
        ?.join("")
        ?.slice(0, 2)
        ?.toUpperCase();

    function back() {
        navigate(-1);
    }

    return (
        <div className="px-5 py-4 border-b border-borderc bg-page">

            <div className="flex items-center justify-between">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-3 min-w-0">

                    {/* Avatar */}
                    {avatar ? (
                        <img
                            src={avatar}
                            alt={name}
                            className="w-10 h-10 rounded-full object-cover"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full border border-glass bg-primary-400/15 text-primary-500 flex items-center justify-center text-sm font-semibold">
                            {initials}
                        </div>
                    )}

                    {/* Title + Meta */}
                    <div className="min-w-0 flex flex-col">

                        <div className="flex items-center gap-2">

                            <h2 className="font-semibold text-text truncate">
                                {selectedContact.title}
                            </h2>

                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-400/10 text-primary-500">
                                {selectedContact.status}
                            </span>

                            {/* COMPLETED BADGE */}
                            {isCompleted && (
                                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-money text-white shrink-0">
                                    <Check size={12} strokeWidth={3} />
                                </span>
                            )}

                        </div>

                        {/* Sub Info */}
                        <div className="flex items-center gap-2 text-xs text-muted">

                            <span>{name}</span>

                            <span>•</span>

                            <span className="text-money font-medium">
                                ₹{selectedContact.amount}
                            </span>

                        </div>

                        {/* Typing Indicator */}
                        {typing && !isCompleted && (
                            <div className="text-xs text-muted flex items-center gap-1 mt-1">
                                <span>{name} typing</span>
                                <span className="animate-pulse">...</span>
                            </div>
                        )}

                    </div>

                </div>

                {/* RIGHT SIDE ACTION */}
                {isAcceptedUser && !isCompleted && (
                    <button
                        onClick={completeCurrentTask}
                        className="
                            px-3 py-1.5
                            text-xs font-medium
                            rounded-full
                            text-white
                            bg-money
                            hover:opacity-90
                            transition
                        "
                    >
                        Complete
                    </button>
                )}

            </div>

        </div>
    );
}