import { ChevronLeft, Check } from "lucide-react";
import { useChat } from "../../../context/ChatProvider";
import { useAuth } from "../../../context/AuthProvider";
import { useNavigate } from "react-router-dom";


export default function MobileChatHeader() {

    const navigate = useNavigate();

    const {
        selectedContact,
        typing,
        isAcceptedUser,
        isCompleted,
        completeCurrentTask,
    } = useChat();

    const { user } = useAuth();

    // console.log(selectedContact);
    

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
        <div className="pr-3 pl-1.5 py-3 border-b border-borderc bg-page">
            <div className="flex items-center gap-2">

                {/* 🔹 LEFT: BACK BUTTON */}
                <button
                    onClick={back}
                    className="rounded-full"
                >
                    <ChevronLeft size={20} className="text-text" />
                </button>

                {/* 🔹 CENTER: AVATAR + INFO */}
                <div className="flex items-center gap-2 -ml-0.5 flex-1 min-w-0">

                    {/* Avatar */}
                    {avatar ? (
                        <img
                            src={avatar}
                            alt={name}
                            className="w-9 h-9 rounded-full object-cover shrink-0"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full border border-glass text-primary-500 flex items-center justify-center text-xs font-semibold shrink-0">
                            {initials}
                        </div>
                    )}

                    {/* Text Block */}
                    <div className="flex flex-col min-w-0 leading-tight">

                        {/* Top Row */}
                        <div className="flex items-center gap-1 min-w-0">

                            <h2 className="font-semibold text-sm text-text truncate">
                                {selectedContact.title}
                            </h2>

                            {isCompleted && (
                                <span className="flex items-center justify-center w-4 h-4 rounded-full bg-money text-white shrink-0">
                                    <Check size={10} strokeWidth={3} />
                                </span>
                            )}
                        </div>

                        {/* Bottom Row */}
                        <div className="flex items-center gap-1 text-[11px] text-muted truncate">
                            <span className="truncate">{name}</span>

                            <span>•</span>

                            <span className="text-money font-medium shrink-0">
                                ₹{selectedContact.amount}
                            </span>
                        </div>

                        <div className="flex flow-row">
                            <span className="text-[9px] py-0.5 pr-1.5 rounded-full text-primary-500 shrink-0">
                                {selectedContact.status}
                            </span>

                            {/* Typing */}
                            {typing && !isCompleted && (
                                <div className="text-[10px] text-muted flex items-center gap-1">
                                    <span>typing</span>
                                    <span className="animate-pulse">...</span>
                                </div>
                            )}
                        </div>



                    </div>
                </div>

                {/* 🔹 RIGHT: ACTION */}
                <div className="flex items-center shrink-0 ml-1.5">
                    {isAcceptedUser && !isCompleted ? (
                        <button
                            onClick={completeCurrentTask}
                            className="
                                px-2.5 py-1
                                text-[11px]
                                font-medium
                                rounded-full
                                text-white
                                bg-money
                                active:scale-95
                                transition
                            "
                        >
                            Complete
                        </button>
                    ) : (
                        <div
                            className="
                                px-2.5 py-1
                                text-[11px]
                                font-medium
                                text-muted
                                shadow mr-0.5
                                border border-button
                                rounded-card
                            "
                        >
                            Posted by me
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}