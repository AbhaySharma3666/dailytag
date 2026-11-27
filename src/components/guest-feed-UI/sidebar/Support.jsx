import { Mail, MessageCircle, Instagram, Phone, Send } from "lucide-react";

export default function Support() {

    const isMobile = () =>
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const email = "dailytag@zohomail.in";
    const phoneNumber = "+919893273475";


    const emailHref = isMobile()
        ? `mailto:${email}`
        : `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;


    return (
        <>
            {/* ===== DESKTOP VIEW ===== */}
            <div className="hidden md:flex flex-col gap-4 mb-4">
                <div className="flex flex-col gap-2">
                    <div>
                        <h3 className="text-text font-medium text-sm">Contact us</h3>
                        <p className="text-muted text-[11px] mt-1">contact us for any Query</p>
                    </div>

                    {/* EMAIL */}
                    <a
                        href={emailHref}
                        target={isMobile() ? "_self" : "_blank"}
                        rel="noopener noreferrer"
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
                        href="https://wa.me/9893273475"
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

                    <a
                        // href="https://t.me/your_username"
                        href="https://web.telegram.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between bg-surface px-3 py-2 rounded-card border border-glass active:scale-95 transition"
                    >
                        <div className="flex items-center gap-3">
                            <Send size={18} className="text-primary-500" />
                            <span className="text-sm text-text">Telegram</span>
                        </div>
                        <span className="text-[10px] text-muted">Chat</span>
                    </a>

                    {isMobile() && (
                        <a
                            href={`tel:${phoneNumber}`}
                            className="flex items-center justify-between bg-surface px-3 py-2 rounded-card border border-glass active:scale-95 transition"
                        >
                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-primary-500" />
                                <span className="text-sm text-text">Call</span>
                            </div>
                            <span className="text-[10px] text-muted">Dial</span>
                        </a>
                    )}

                </div>
            </div>
        </>


    );
}
