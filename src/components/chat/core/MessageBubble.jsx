import { memo, useState } from "react";
import ImageGrid from "./ImageGrid";
import ImagePreviewModal from "./ImagePreviewModal";

const formatMessageTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
};

const MessageBubble = memo(({ msg }) => {

    const getFileType = (url) => {
        if (!url) return "file";
        if (url.match(/\.(jpeg|jpg|png|webp)$/i)) return "image";
        if (url.match(/\.(mp4|webm|ogg)$/i)) return "video";
        if (url.match(/\.pdf$/i)) return "pdf";
        return "file";
    };

    const getFileIcon = (url) => {
        if (!url) return "🔗";
        if (url.match(/\.pdf$/i)) return "📄";
        if (url.match(/\.(doc|docx)$/i)) return "📝";
        if (url.match(/\.(xls|xlsx)$/i)) return "📊";
        if (url.match(/\.(zip|rar)$/i)) return "🗜️";
        return "📎";
    };

    const [previewIndex, setPreviewIndex] = useState(null);

    const normalized = msg.attachments?.map(file =>
        typeof file === "string" ? { url: file } : file
    ) || [];

    const images = normalized.filter(f => getFileType(f.url) === "image");

    return (
        <>
            <div
                className={`
                    relative p-1
                    rounded-xl
                    max-w-[75%]
                    text-[13px]
                    leading-relaxed
                    wrap-break-word
                    overflow-hidden
                    shadow-sm
                    ${msg.fromSelf
                        ? "bg-accent-400 text-white rounded-br-md"
                        : "bg-surface border border-borderc text-text rounded-bl-md"
                    }
                `}
            >

                {/* 🖼️ IMAGE GRID */}
                {images.length > 0 && (
                    <div className="mb-1">
                        <ImageGrid
                            images={images}
                            onPreview={(i) => setPreviewIndex(i)}
                        />
                    </div>
                )}

                {/* 📄 FILES */}
                {normalized
                    .filter(f => getFileType(f.url) !== "image")
                    .map((file, i) => {
                        const fileName =
                            file.url?.split("/").pop()?.split("?")[0] || "File";

                        return (
                            <a
                                key={i}
                                href={file.url}
                                target="_blank"
                                className="flex items-center gap-2 px-2.5 py-2 bg-muted/80 rounded-lg hover:bg-muted transition max-w-full overflow-hidden"
                            >
                                <span className="text-base shrink-0">
                                    {getFileIcon(file.url)}
                                </span>

                                <div className="flex flex-col overflow-hidden">
                                    <span className="truncate text-xs">
                                        {fileName}
                                    </span>
                                    <span className="text-[10px] opacity-60">
                                        Tap to download
                                    </span>
                                </div>
                            </a>
                        );
                    })}

                {/* MESSAGE */}
                {msg.message && (
                    <p className="ml-1.5 mr-6 pr-10">
                        {msg.message}
                    </p>
                )}

                {/* TIME */}
                <span
                    className={`
                        absolute bottom-1 right-2
                        text-[10px]
                        whitespace-nowrap
                        ${msg.fromSelf ? "text-white/70" : "text-muted"}
                    `}
                >
                    {msg.status === "sending"
                        ? "Sending..."
                        : formatMessageTime(msg.createdAt)}
                </span>
            </div>

            {/* 🔥 PREVIEW MODAL */}
            <ImagePreviewModal
                images={images}
                previewIndex={previewIndex}
                setPreviewIndex={setPreviewIndex}
            />
        </>
    );
});

export default MessageBubble;