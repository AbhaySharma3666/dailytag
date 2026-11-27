import { useEffect, useRef } from "react";
import ChatSidebar from "../../components/chat/ChatSidebar";
import ChatHeader from "../../components/chat/ChatHeader";
import MessageRoom from "../../components/chat/MessageRoom";
import ChatInput from "../../components/chat/ChatInput";
import MobileChatPanel from "../../components/chat/mobile/MobileChatPanel";

import { useChat } from "../../context/ChatProvider";


export default function ChatPage() {
    const { selectedChatId, selectContact } = useChat();

    /* ================= BACK BUTTON (STATE-DRIVEN) ================= */

    const hasPushedRef = useRef(false);

    // OPEN → push
    useEffect(() => {
        if (selectedChatId && !hasPushedRef.current) {
            window.history.pushState({ chat: true }, "");
            hasPushedRef.current = true;
        }
    }, [selectedChatId]);

    // BACK → close
    useEffect(() => {
        const handlePop = () => {
            selectContact(null);
            hasPushedRef.current = false;
        };

        window.addEventListener("popstate", handlePop);

        return () => {
            window.removeEventListener("popstate", handlePop);
        };
    }, [selectContact]);

    /* ================= SWIPE BACK (MOBILE) ================= */

    const touchStartX = useRef(0);
    const touchCurrentX = useRef(0);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
        touchCurrentX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        const diff = touchCurrentX.current - touchStartX.current;
        if (diff > 80) {
            window.history.back();
        }
    };

    return (
        <div className="h-dvh lg:h-[calc(100dvh-48px)] w-full lg:max-w-286 lg:pt-6 lg:pb-4 mx-auto flex">

            {/* ================= DESKTOP ================= */}
            <div className="hidden md:flex w-full h-full gap-1">

                {/* SIDEBAR */}
                <aside className="flex flex-col w-1/3 max-w-sm bg-surface border border-borderc rounded-l-lg shadow-sm overflow-hidden">
                    <ChatSidebar />
                </aside>

                {/* CHAT PANEL */}
                <main className="flex flex-col flex-1 bg-page border border-borderc shadow-sm rounded-r-lg overflow-hidden">
                    {!selectedChatId ? (
                        <div className="flex flex-1 items-center justify-center text-muted text-lg">
                            Select a chat
                        </div>
                    ) : (
                        <>
                            <ChatHeader />
                            <MessageRoom />
                            <ChatInput />
                        </>
                    )}
                </main>
            </div>

            {/* ================= MOBILE ================= */}
            <div className="md:hidden flex w-full h-full">
                <ChatSidebar />
            </div>

            {/* ================= MOBILE CHAT PANEL ================= */}
            <div
                className={`
                    fixed inset-0 md:hidden
                    will-change-transform
                    contain-layout 
                    transform transition-transform duration-300 ease-in-out
                    ${selectedChatId ? "translate-x-0" : "translate-x-full"}
                `}
            >
                <div className="w-full h-full">
                    <MobileChatPanel open={!!selectedChatId} />
                </div>
            </div>

        </div>
    );
}