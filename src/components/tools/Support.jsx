import { Mail, MessageCircle, Instagram } from "lucide-react";
export default function Support() {
    return (
        <>
            {/* ===== DESKTOP VIEW ===== */}
            <div className="hidden md:flex flex-col gap-4 mb-4">
                <div className="flex flex-col gap-2">
                    <div>
                        <h3 className="text-text font-medium text-sm">Support</h3>
                        <p className="text-muted text-[11px] mt-1">Choose a support channel</p>
                    </div>

                    {/* EMAIL */}
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=dailytag@zohomail.in"
                        target="_blank"
                        className="flex items-center justify-between bg-surface px-3 py-2 rounded-card border border-glass active:scale-95 transition"
                    >
                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-primary-500" />
                            <span className="text-sm text-text">Email</span>
                        </div>
                        <span className="text-[10px] text-muted">Open</span>
                    </a>

                    {/* WHATSAPP */}
                    <a
                        href="https://whatsapp.com/channel/0029VbBOu2Y0QeasWDGfui25"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-surface px-3 py-2 rounded-card border border-glass active:scale-95 transition"
                    >
                        <div className="flex items-center gap-3">
                            <MessageCircle size={18} className="text-primary-500" />
                            <span className="text-sm text-text">WhatsApp</span>
                        </div>
                        <span className="text-[10px] text-muted">Chat</span>
                    </a>

                    {/* INSTAGRAM */}
                    <a
                        href="https://www.instagram.com/dailytag.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-surface px-3 py-2 rounded-card border border-glass active:scale-95 transition"
                    >
                        <div className="flex items-center gap-3">
                            <Instagram size={18} className="text-primary-500" />
                            <span className="text-sm text-text">Instagram</span>
                        </div>
                        <span className="text-[10px] text-muted">Visit</span>
                    </a>
                </div>
            </div>
        </>
    );
}

