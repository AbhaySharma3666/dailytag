import { SendHorizontal } from "lucide-react";
import { useChat } from "../../context/ChatProvider";
import CompletedBanner from "./CompletedBanner";

export default function ChatInput() {

    const {
        input,
        handleInputChange,
        sendMessage,
        isLocked,
    } = useChat();

    const hasText = input.trim().length > 0;

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && hasText) {
            sendMessage();
        }
    };

    // 🔒 CHAT LOCKED
    if (isLocked) {
        return <CompletedBanner />;
    }

    return (
        <div className="border-t border-borderc bg-page p-4">

            <div className="flex items-center gap-2">

                {/* INPUT */}
                <input
                    type="text"
                    value={input}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="sentences"
                    spellCheck="true"
                    inputMode="text"
                    name="chat-message"
                    className="
                        flex-1
                        px-4 py-2
                        rounded-full
                        border border-borderc
                        bg-surface
                        text-text
                        text-sm
                        outline-none
                        transition
                        focus:border-accent-500
                    "
                />

                {/* SEND BUTTON */}
                <button
                    onClick={sendMessage}
                    className={`
                        flex items-center justify-center
                        h-10 w-10
                        rounded-full
                        text-white
                        transition-all duration-200
                        bg-main-gradient
                        ${hasText
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-75 pointer-events-none"}
                    `}
                >
                    <SendHorizontal size={18} />
                </button>

            </div>

        </div>
    );
}