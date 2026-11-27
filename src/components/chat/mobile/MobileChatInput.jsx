import { SendHorizontal } from "lucide-react";
import { useChat } from "../../../context/ChatProvider";
import CompletedBanner from "./../CompletedBanner";
import { useRef, useState } from "react";
import { Paperclip } from 'lucide-react';

export default function MobileChatInput() {
    const {
        input,
        handleInputChange,
        sendMessage,
        isLocked,
    } = useChat();

    const [attachments, setAttachments] = useState([]);
    const fileInputRef = useRef(null);

    const hasContent =
        input.trim().length > 0 || attachments.length > 0;

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();

            if (!hasContent) return;

            sendMessage({
                attachments: attachments.map(a => a.file)
            });

            setAttachments([]);
            handleInputChange({ target: { value: "" } });

            e.target.style.height = "auto"; // reset height
        }
    };

    // 🔒 LOCKED STATE
    if (isLocked) {
        return <CompletedBanner />;
    }

    return (
        <div
            className="shrink-0 sticky bottom-0 z-10 bg-page border-t border-borderc"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
            <div className="px-3 py-2">

                <div
                    className="
                        bg-surface border border-borderc
                        rounded-3xl
                        px-2 py-1.5
                        transition-all duration-200
                    "
                >

                    {/* 🔹 FILE PREVIEW STRIP */}
                    <div
                        className={`
                            flex gap-2 overflow-x-auto
                            transition-all duration-200
                            ${attachments.length > 0
                                ? "max-h-20 mb-2 py-2 opacity-100"
                                : "max-h-0 opacity-0"}
                            `}
                    >
                        {attachments.map((item) => (
                            <div
                                key={item.id}
                                className="
                                relative shrink-0
                                animate-[fadeIn_.2s_ease]
                                "
                            >
                                {item.type === "image" ? (
                                    <img
                                        src={item.previewUrl}
                                        className="w-16 h-16 object-cover rounded-xl"
                                    />
                                ) : (
                                    <div className="w-16 h-16 bg-muted rounded-xl flex flex-col items-center justify-center text-[10px] px-1">
                                        📄
                                        <span className="truncate w-full text-center">
                                            {item.file.name}
                                        </span>
                                    </div>
                                )}

                                <button
                                    onClick={() =>
                                        setAttachments(prev =>
                                            prev.filter(a => a.id !== item.id)
                                        )
                                    }
                                    className="
                                        absolute -top-1 -right-1
                                        w-5 h-5 rounded-full
                                        bg-black text-white text-xs
                                        flex items-center justify-center
                                    "
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* 🔹 MAIN INPUT ROW */}
                    <div className="flex items-end gap-2">

                        {/* 📎 PAPERCLIP */}
                        <label
                            htmlFor="file-input"
                            className="
                                h-9 w-9 shrink-0 text-text
                                flex items-center justify-center
                                rounded-full hover:bg-black/5
                                active:scale-95 transition
                            "
                        >
                            <Paperclip
                                size={18}
                                style={{ transform: "rotate(180deg)" }}
                            />
                        </label>

                        {/* ✍️ TEXTAREA */}
                        <textarea
                            value={input}
                            onChange={(e) => {
                                handleInputChange(e);

                                // auto resize
                                e.target.style.height = "auto";
                                e.target.style.height = e.target.scrollHeight + "px";
                            }}
                            onKeyDown={handleKeyDown}
                            placeholder="Message"
                            rows={1}
                            className="
                                self-center flex-1 
                                resize-none bg-transparent
                                text-sm outline-none 
                                max-h-32 overflow-y-auto
                                leading-relaxed
                            "
                        />

                        {/* 🚀 SEND BUTTON */}
                        <button
                            onClick={() => {
                                sendMessage({
                                    attachments: attachments.map(a => a.file)
                                });
                                setAttachments([]);
                            }}
                            disabled={!hasContent}
                            className={`
                                h-9 w-9 shrink-0
                                flex items-center justify-center
                                rounded-full
                                bg-main-gradient text-white
                                transition-all duration-200

                            ${hasContent
                                    ? "opacity-100 scale-100"
                                    : "opacity-0 scale-75 pointer-events-none"
                                }
                        `}
                        >
                            <SendHorizontal size={16} />
                        </button>

                    </div>
                </div>

                {/* 🔹 HIDDEN FILE INPUT */}
                <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    accept="image/*,video/*"
                    id="file-input"
                    className="hidden"
                    onChange={(e) => {
                        const selected = Array.from(e.target.files);

                        const formatted = selected.map(file => ({
                            id: crypto.randomUUID(),
                            file,
                            type: file.type.startsWith("image") ? "image" : "doc",
                            previewUrl: file.type.startsWith("image")
                                ? URL.createObjectURL(file)
                                : null,
                        }));

                        setAttachments(prev => [...prev, ...formatted]);
                        fileInputRef.current.value = "";
                    }}
                />

            </div>
        </div>
    );
}
