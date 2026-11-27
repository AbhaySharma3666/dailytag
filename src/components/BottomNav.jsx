import { NavLink } from "react-router-dom";
import {
    Home,
    LayoutDashboard,
    MessageCircleMore,
} from "lucide-react";
import BottomPlus from "./post/pg/BottomPlus";
import { useChat } from "../context/ChatProvider";
import { useAuth } from "../context/AuthProvider";
import { useState } from "react";

export default function BottomNav() {

    const { hasUnread } = useChat();
    const { user } = useAuth();

    const initials = user?.fullName
        ?.split(" ")
        ?.map(n => n[0])
        ?.join("")
        ?.slice(0, 2)
        ?.toUpperCase();

    return (
        <nav
            role="navigation"
            aria-label="Primary"
            className="
                fixed bottom-0 left-0 right-0 z-40
                border-t border-gray-200 bg-white
                sm:hidden
            "
        >
            <ul className="flex items-center justify-between px-2 py-1">
                <NavItem to="/" label="Home" icon={Home} />
                <NavItem to="/dashboard" label="Dashboard" icon={LayoutDashboard} />

                {/* Center Post Action */}
                <li className="relative -top-4">
                    <BottomPlus />
                </li>

                <NavItem to="/messages" label="Chat" icon={MessageCircleMore} showDot={hasUnread} />

                <NavItem
                    to="/profile"
                    label="Profile"
                    icon={() => (
                        <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center">
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={initials}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full rounded-full bg-surface border border-button text-primary-500 flex items-center justify-center text-[10px] font-semibold leading-none">
                                    {initials}
                                </div>
                            )}
                        </div>
                    )}
                />
            </ul>
        </nav>
    );
}

function NavItem({ to, icon: Icon, label, showDot }) {
    return (
        <li className="flex-1">
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `
                    relative flex flex-col items-center justify-center gap-0.5
                    py-2 text-[11px] transition-all duration-200
                    ${isActive
                        ? "text-primary-500 font-semibold"
                        : "text-text hover:text-primary-400"
                    }
                    `
                }
                aria-label={label}
                aria-current={({ isActive }) =>
                    isActive ? "page" : undefined
                }
            >
                {({ isActive }) => (
                    <>
                        {/* ✅ ICON WRAPPER */}
                        <div className="relative flex items-center justify-center">
                            <Icon className="w-5 h-5" />

                            {/* ✅ Smooth Dot */}
                            <span
                                className={`
                                    absolute -top-0.5 -right-0.5
                                    h-2 w-2 rounded-full
                                    transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
                                    ${showDot
                                        ? "opacity-100 scale-100"
                                        : "opacity-0 scale-0"}
                                `}
                            >
                                {/* Pulse */}
                                <span
                                    className={`
                                        absolute inset-0 rounded-full bg-main-gradient
                                        ${showDot ? "animate-ping opacity-75" : "opacity-0"}
                                    `}
                                />

                                {/* Solid dot */}
                                <span className="relative block h-2 w-2 rounded-full bg-main-gradient" />
                            </span>
                        </div>

                        {/* Label */}
                        <span className="leading-none">
                            {label}
                        </span>

                        {/* Active indicator */}
                        <span
                            className={`
                                pointer-events-none absolute -bottom-1
                                h-1 w-12 rounded-full bg-main-gradient
                                transition-all duration-300 origin-center
                                ${isActive
                                    ? "opacity-100 scale-x-100"
                                    : "opacity-0 scale-x-0"}
                            `}
                        />
                    </>
                )}
            </NavLink>
        </li>
    );
}

function Avatar({ avatar, name, initials }) {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className="relative w-5 h-5 rounded-full overflow-hidden flex items-center justify-center">

            {/* ✅ Skeleton (shows while loading) */}
            {!loaded && (
                <div className="absolute inset-0 animate-pulse bg-gray-300/40" />
            )}

            {avatar ? (
                <img
                    src={avatar}
                    alt={name}
                    onLoad={() => setLoaded(true)}
                    onError={() => setLoaded(true)}
                    className={`
                        w-full h-full object-cover
                        transition-opacity duration-300
                        ${loaded ? "opacity-100" : "opacity-0"}
                    `}
                />
            ) : (
                <div className="w-full h-full rounded-full bg-surface border border-button text-primary-500 flex items-center justify-center text-[10px] font-semibold leading-none">
                    {initials}
                </div>
            )}
        </div>
    );
}