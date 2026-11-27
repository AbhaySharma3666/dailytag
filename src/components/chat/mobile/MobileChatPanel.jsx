// import ChatHeader from "./ChatHeader";
import MobileMessageRoom from "./MobileMessageRoom";
import MobileChatHeader from "./MobileChatHeader";
import MobileChatInput from "./MobileChatInput";

export default function MobileChatPanel({ open }) {
    if (!open) return null;

    return (
        <div
            className="
                w-full h-full flex flex-col md:hidden
            "
            style={{
                height: "100dvh",
            }}
        >
            {/* 🔹 HEADER */}
            <MobileChatHeader />

            {/* 🔹 MESSAGE AREA (ONLY SCROLLABLE AREA) */}
            <MobileMessageRoom />

            {/* 🔹 INPUT (NATURAL FLOW) */}
            <MobileChatInput />
        </div>
    );
}