import { Phone, MapPin } from "lucide-react";
import { useAuth } from "../../context/AuthProvider";


export const ProfilePost = () => {

    const { profile, loading, profileLoading } = useAuth();
    if (loading || profileLoading) {
        return (
            <div className="bg-page shadow-lg border border-borderc rounded-lg overflow-hidden">
                {/* Gradient Header */}
                <div className="h-20 bg-main-gradient relative">
                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2">
                        <div className="w-14 h-14 rounded-full bg-surface border border-glass flex items-center justify-center">
                            <div className="w-6 h-6 rounded-full bg-gray-300 animate-pulse duration-1000" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-9 px-4 pb-4 space-y-2.5">
                    {/* Identity Block */}
                    <div className="text-center space-y-0.5">
                        <div className="w-24 h-4 bg-gray-300 rounded animate-pulse mx-auto duration-1000" />
                        <div className="w-20 h-3 bg-gray-300 rounded animate-pulse mx-auto duration-1000" />
                    </div>

                    {/* Soft Anchor */}
                    <div className="h-px bg-borderc opacity-40" />

                    {/* Bio */}
                    <div className="w-40 h-3 bg-gray-300 rounded animate-pulse mx-auto duration-1000" />

                    {/* Meta Information */}
                    <div className="pt-1 space-y-1.5 text-xs">
                        <div className="flex items-center gap-2 text-muted">
                            <div className="w-6 h-3 bg-gray-300 rounded animate-pulse duration-1000" />
                        </div>

                        <div className="flex items-center gap-2 text-muted">
                            <div className="w-24 h-3 bg-gray-300 rounded animate-pulse duration-1000" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="bg-page border border-borderc rounded-lg shadow-lg overflow-hidden">
                {/* Gradient Header */}
                <div className="h-20 bg-main-gradient relative">
                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2">
                        <div className="w-14 h-14 rounded-full bg-surface border border-glass flex items-center justify-center text-primary-500 text-sm">
                            ?
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-9 px-4 pb-4 space-y-3 text-center">
                    <div className="text-sm font-semibold text-text">
                        Profile unavailable
                    </div>

                    <p className="text-xs text-muted leading-relaxed">
                        We couldn’t load your profile details right now.
                        Please check your internet connection and try again.
                    </p>

                    {/* Soft Anchor */}
                    <div className="h-px bg-borderc opacity-40" />

                    <div className="text-[11px] text-muted">
                        Offline or network issue
                    </div>
                </div>
            </div>
        );
    }


    const {
        fullName,
        email,
        bio,
        phone,
        city,
        state,
        country,
        avatar,
    } = profile;

    const initials = fullName
        .split(" ")
        .map(n => n[0])
        .slice(0, 2)
        .join("");

    return (
        <div className="bg-page shadow-lg border border-borderc rounded-lg overflow-hidden">
            {/* Gradient Header */}
            <div className="h-20 bg-main-gradient relative">
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2">
                    <div
                        className="
                            w-14 h-14
                            rounded-full
                            bg-surface
                            border border-glass
                            flex items-center justify-center
                            overflow-hidden
                            shadow-sm
                        "
                    >
                        {avatar ? (
                            <img
                                src={avatar}
                                alt="avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-sm font-semibold text-primary-500">
                                {initials}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="pt-9 px-4 pb-4 space-y-2.5">
                {/* Identity Block */}
                <div className="text-center space-y-0.5">
                    <div className="text-sm font-semibold text-text truncate">
                        {fullName}
                    </div>
                    <div className="text-[11px] text-muted truncate">
                        {email}
                    </div>
                </div>

                {/* Bio */}
                <div className="text-xs text-muted text-center truncate">
                    {bio}
                </div>

                {/* Meta Information */}
                <div className="pt-2 space-y-1.5 text-xs">
                    <div className="flex items-center gap-2 text-muted">
                        <Phone size={12} className="text-primary-500 shrink-0" />
                        <span>+91 {phone}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted truncate">
                        <MapPin size={12} className="text-primary-500 shrink-0" />
                        <span className="truncate">
                            {city}, {state}, {country}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
