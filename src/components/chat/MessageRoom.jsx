import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import { useChat } from "../../context/ChatProvider";

const formatMessageTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
};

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

function MessageRoom() {
    const { messages } = useChat();
    const containerRef = useRef(null);
    const isFirstLoad = useRef(true);
    const [isAtBottom, setIsAtBottom] = useState(true);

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
        if (!el) return;

        if (isFirstLoad.current) {
            el.scrollTop = el.scrollHeight;
            isFirstLoad.current = false;
            return;
        }

        if (isAtBottom) {
            el.scrollTop = el.scrollHeight;
        }
    }, [messages, isAtBottom]);

    return (
        <div
            ref={containerRef}
            className="flex-1 md:overflow-y-auto px-5 py-4 space-y-3 bg-page"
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
                        {showSeparator && (
                            <div className="flex justify-center my-4">
                                <span className="text-xs text-muted px-3 py-1 rounded-full bg-surface border border-borderc">
                                    {getDateSeparatorLabel(msg.createdAt)}
                                </span>
                            </div>
                        )}

                        <div
                            className={`flex ${msg.fromSelf ? "justify-end" : "justify-start"
                                }`}
                        >
                            <div
                                className={`
                                    relative
                                    px-4 py-2
                                    pr-16
                                    rounded-xl
                                    max-w-xs
                                    text-sm
                                    shadow-sm
                                    wrap-break-word
                                    overflow-hidden
                                    ${msg.fromSelf
                                        ? "bg-accent-500 text-white"
                                        : "bg-surface border border-borderc text-text"
                                    }
                                `}
                            >
                                <p className="wrap-break-word mr-2">{msg.message}</p>

                                <span
                                    className={`
                                        absolute
                                        bottom-1.5
                                        right-3
                                        text-[10px]
                                        whitespace-nowrap
                                        ${msg.fromSelf ? "text-white/70" : "text-muted"
                                        }
                                    `}
                                >
                                    {msg.status === "sending"
                                        ? "Sending..."
                                        : formatMessageTime(msg.createdAt)}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default React.memo(MessageRoom);