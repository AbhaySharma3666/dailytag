import { useState, useEffect } from "react";
import { Camera } from "lucide-react";

function isMobile() {
    if (typeof navigator === "undefined") return false;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
    );
}

export default function AvatarUpload({
    avatarPreview,
    profileAvatar,
    initials,
    onFileSelected,
}) {
    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        setMobile(isMobile());
    }, []);

    return (
        <div className="relative w-28 h-28 rounded-full overflow-hidden border border-borderc bg-surface">
            {avatarPreview ? (
                <img
                    src={avatarPreview}
                    alt="avatar"
                    className="w-full h-full object-cover"
                />
            ) : profileAvatar ? (
                <img
                    src={profileAvatar}
                    alt="avatar"
                    className="w-full h-full object-cover"
                />
            ) : (
                <div className="flex items-center justify-center w-full h-full text-primary-500 font-semibold text-lg">
                    {initials}
                </div>
            )}

            {/* Overlay for Desktop: hover */}
            {!mobile && (
                <label
                    htmlFor="avatar-file-input"
                    className="
                        absolute inset-0
                        bg-black/40
                        opacity-0 hover:opacity-100
                        transition
                        flex flex-col items-center justify-center
                        text-white text-xs
                        cursor-pointer
                        rounded-full
                    "
                >
                    <Camera size={18} />
                    Change
                </label>
            )}

            {/* Always visible button on Mobile */}
            {mobile && (
                <label
                    htmlFor="avatar-file-input"
                    className="
                        absolute bottom-2 right-2
                        bg-black/60
                        rounded-full
                        p-2
                        flex items-center justify-center
                        cursor-pointer
                        text-white
                        text-xs
                        shadow-lg
                        select-none
                    "
                    aria-label="Change Avatar"
                >
                    <Camera size={18} />
                </label>
            )}

            <input
                type="file"
                id="avatar-file-input"
                accept="image/*"
                className="hidden"
                onChange={(e) => onFileSelected(e.target.files?.[0])}
                aria-label="Select avatar image"
            />
        </div>
    );
}