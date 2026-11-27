import { useState } from "react";
import { Copy, Share2, Check } from "lucide-react";

export default function Invite({ link = "https://dailytag.in" }) {
    const [copied, setCopied] = useState(false);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        } catch {
            console.warn("Clipboard not supported");
        }
    };

    const shareLink = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Join me",
                    text: "Use my referral link",
                    url: link,
                });
                return;
            } catch {
                // user cancelled → fallback to copy
            }
        }
        copyLink();
    };

    return (
        <div className="w-full">

            {/* DESKTOP */}
            <div className="flex flex-col gap-3">
                <div className="px-1 md:px-0">
                    <h3 className="text-text font-medium text-sm mb-1">Invite</h3>
                    <p className="text-muted text-xs">
                        Share your referral and earn rewards!
                    </p>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        readOnly
                        value={link}
                        className="w-full bg-page md:bg-glass text-xs text-text px-3 py-2 rounded-card border border-borderc"
                    />

                    <button
                        type="button"
                        onClick={copyLink}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-card hover:bg-glass transition active:scale-95"
                        aria-label="Copy link"
                    >
                        {copied ? (
                            <Check size={16} className="text-primary-500" />
                        ) : (
                            <Copy size={16} className="text-text" />
                        )}
                    </button>
                </div>

                <button
                    type="button"
                    onClick={shareLink}
                    className="bg-main-gradient text-white py-2 rounded-card text-sm hover:bg-primary-400 transition flex items-center justify-center gap-2 active:scale-95"
                >
                    <Share2 size={16} />
                    Share / Copy Link
                </button>
            </div>

        </div>
    );
}
