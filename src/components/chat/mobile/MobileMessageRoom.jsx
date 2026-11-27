import { useEffect, useRef, useState, useLayoutEffect, memo, useCallback } from "react";
import { useChat } from "../../../context/ChatProvider";
import MessageBubble from "../core/MessageBubble";


const getDateSeparatorLabel = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();

    const isToday = date.toDateString() === now.toDateString();

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    const isYesterday = date.toDateString() === yesterday.toDateString();

    const diffInMs = now - date;
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    if (isToday) return "Today";
    if (isYesterday) return "Yesterday";
    if (diffInDays < 7)
        return date.toLocaleDateString([], { weekday: "long" });

    return date.toLocaleDateString("en-GB");
};

function MessageSkeleton() {
    return (
        <div className="flex-1 px-3 py-3 space-y-3 bg-page">
            {[...Array(10)].map((_, i) => {
                const isSelf = i % 2 !== 0;

                // show fake date separator occasionally
                const showDate = i === 0 || i === 4 || i === 7;

                return (
                    <div key={i}>

                        {/* 🔹 DATE SEPARATOR SKELETON */}
                        {showDate && (
                            <div className="flex justify-center my-2">
                                <div className="h-5 w-20 rounded-full bg-surface" />
                            </div>
                        )}

                        {/* 🔹 MESSAGE BUBBLE */}
                        <div
                            className={`flex ${isSelf ? "justify-end" : "justify-start"
                                }`}
                        >
                            <div
                                className={`
                                    h-9
                                    rounded-2xl
                                    max-w-[65%]
                                    animate-pulse
                                    ${isSelf
                                        ? "bg-accent-500 opacity-10 rounded-br-md"
                                        : "bg-muted rounded-bl-md"
                                    }
                                    ${i % 3 === 0
                                        ? "w-40"
                                        : i % 2 === 0
                                            ? "w-28"
                                            : "w-32"
                                    }
                                `}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function MobileMessageRoom() {
    const { messages, selectedChatId, loadingChatId } = useChat();
    const containerRef = useRef(null);
    const isFirstLoad = useRef(true);
    const [isAtBottom, setIsAtBottom] = useState(true);
    const hasRenderedMessages = useRef(false);
    const prevMsgLength = useRef(0);

    // console.log(messages);

    /* ================= NO CHAT SELECTED ================= */

    if (!selectedChatId) return null;

    /* ================= LOADING STATE ================= */

    const isLoading =
        loadingChatId === selectedChatId &&
        (!messages || messages.length === 0);

    const [showSkeleton, setShowSkeleton] = useState(false);

    useEffect(() => {
        if (isLoading) {
            const t = setTimeout(() => setShowSkeleton(true), 120);
            return () => clearTimeout(t);
        } else {
            setShowSkeleton(false);
        }
    }, [isLoading]);

    /* ================= BOTTOM-SCROLL ================= */

    const checkIfAtBottom = () => {
        const el = containerRef.current;
        if (!el) return;

        const threshold = 100;
        const isBottom =
            el.scrollHeight - el.scrollTop - el.clientHeight < threshold;

        setIsAtBottom(isBottom);
    };

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        el.addEventListener("scroll", checkIfAtBottom);
        return () => el.removeEventListener("scroll", checkIfAtBottom);
    }, []);

    useLayoutEffect(() => {
        const el = containerRef.current;
        if (!el || showSkeleton) return;

        const currentLength = messages.length;

        // 🔹 FIRST LOAD (after skeleton)
        if (!hasRenderedMessages.current) {
            el.scrollTop = el.scrollHeight; // no animation
            hasRenderedMessages.current = true;
        }
        // 🔹 NEW MESSAGE
        else if (currentLength > prevMsgLength.current) {
            if (isAtBottom) {
                el.scrollTo({
                    top: el.scrollHeight,
                    behavior: "smooth", // 🔥 smooth scroll here
                });
            }
        }

        prevMsgLength.current = currentLength;
    }, [messages, showSkeleton, isAtBottom]);

    useEffect(() => {
        hasRenderedMessages.current = false;
        isFirstLoad.current = true;
    }, [selectedChatId]);


    /* ================= LOADER ================= */

    if (showSkeleton) return <MessageSkeleton />;

    return (
        <div
            ref={containerRef}
            className="
                flex-1
                overflow-y-auto
                px-3 pb-3
                space-y-2
                bg-page
            "
        >
            {messages.map((msg, index) => {
                const currentDate = new Date(msg.createdAt).toDateString();
                const prevDate =
                    index > 0
                        ? new Date(messages[index - 1].createdAt).toDateString()
                        : null;

                const showSeparator = currentDate !== prevDate;

                return (
                    <div key={msg._id}>

                        {/* 🔹 DATE SEPARATOR */}
                        {showSeparator && (
                            <div className="flex justify-center my-3">
                                <span className="
                                    text-[11px]
                                    text-muted
                                    px-2.5 py-0.5
                                    rounded-full
                                    bg-surface
                                    border border-borderc
                                    "
                                >
                                    {getDateSeparatorLabel(msg.createdAt)}
                                </span>
                            </div>
                        )}

                        {/* 🔹 MESSAGE ROW */}
                        <div className="flex flex-col">

                            <div
                                key={msg.id}
                                className={`flex ${msg.fromSelf ? "justify-end" : "justify-start"}`}
                            >
                                <MessageBubble msg={msg} />
                            </div>

                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default memo(MobileMessageRoom);