import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useWallet } from "../hooks/wallet/useWallet"
import { useNavigate } from "react-router-dom";

import {
    Home,
    LayoutDashboard,
    UserRoundPen,
    MessageCircleMore,
    Wallet,
    Moon,
    Sun,
    Menu,
    X
} from "lucide-react";

import { useChat } from "../context/ChatProvider";
import LocationCard from "../components/location/LocationCard"

import lightLogo from "../assets/image/LOGO/LogoLight.png";
import darkLogo from "../assets/image/LOGO/LogoDark.png";
import Support from "./tools/Support";


export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const { balance, loading2 } = useWallet();
    const navigate = useNavigate();
    const { hasUnread } = useChat();

    const logo = theme === "light" ? lightLogo : darkLogo;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [mobileOpen]);

    const openMenu = () => {
        setMobileOpen(true);
        setIsAnimating(true);
    };

    const closeMenu = () => {
        setIsAnimating(true);
        setMobileOpen(false);

        setTimeout(() => {
            setIsAnimating(false);
        }, 300); // match animation
    };

    const wallet = () => {
        navigate("/wallet");
        closeMenu();
    };

    return (
        <nav className="w-full h-12 fixed top-0 left-0 right-0 z-50 bg-page border-b border-borderc px-2 md:px-4">
            <div className="mx-auto max-w-286 h-full flex items-center">

                {/* LEFT — Logo */}
                <div className="flex items-center pl-2 md:pl-0">
                    <img
                        src={logo}
                        alt="DailyTag"
                        className="h-7 object-contain"
                    />
                </div>

                {/* CENTER — Navigation */}
                <div className="flex-1 hidden md:flex justify-center">
                    <div className="flex items-center gap-2">
                        <NavItem to="/" icon={Home} label="Home" />
                        <NavItem to="/dashboard" icon={LayoutDashboard} label="My Dashboard" />
                        <NavItem to="/messages" icon={MessageCircleMore} label="Chat" showDot={hasUnread} />
                        <NavItem to="/wallet" icon={Wallet} label="Wallet" />
                        <NavItem to="/profile" icon={UserRoundPen} label="Profile" />
                    </div>
                </div>

                <div className="flex-1 md:hidden"></div>

                {/* LOCATION */}
                <LocationCard />

                {/* RIGHT — Theme Toggle */}
                <div className="hidden md:flex items-center justify-end">
                    <div className="flex items-center gap-6 border-l border-glass pl-4">
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="p-2 rounded-card hover:opacity-90 transition"
                        >
                            {theme === "light" ? (
                                <Moon size={18} className="text-primary-400" />
                            ) : (
                                <Sun size={18} className="text-primary-500" />
                            )}
                        </button>
                    </div>

                </div>

                {/* Hambuger */}
                <button
                    onClick={mobileOpen ? closeMenu : openMenu}
                    className="md:hidden text-text border-l border-glass px-2">
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

                {(mobileOpen || isAnimating) && (
                    <div className="fixed inset-0 z-50 md:hidden">
                        {/* BACKDROP */}
                        <div
                            onClick={closeMenu}
                            className={`absolute inset-0 bg-black/40 backdrop-blur-sm
                        ${mobileOpen ? "opacity-100" : "opacity-0"}
                        transition-opacity duration-300`} />


                        {/* RIGHT PANEL */}
                        <div
                            className={`absolute right-0 top-0 h-full w-72 bg-surface border-l border-borderc
                            px-4 py-6 flex flex-col ${mobileOpen ? "animate-slideIn" : "animate-slideOut"}`}>

                            {/* CLOSE BUTTON */}
                            <button className="self-end mb-4" onClick={closeMenu}>
                                <X size={20} className="text-text" />
                            </button>

                            {/* WALLET CARD */}
                            <button
                                onClick={wallet}
                                className="rounded-xl h-auto border border-borderc shadow-lg bg-page p-4 space-y-3">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Wallet size={24} className="text-primary-500" />

                                        <div>
                                            <p className="text-sm text-muted uppercase tracking-wide">
                                                Wallet Balance
                                            </p>
                                            <p className="text-[11px] text-muted text-left">
                                                Default Balance
                                            </p>
                                        </div>
                                    </div>

                                    {/* Status dot */}
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                                </div>

                                {/* Balance */}
                                <div className="h-6">
                                    {loading2 ? (
                                        <p className="text-money text-lg text-left">loading...</p>
                                    ) : (
                                        <p className="text-xl font-semibold text-money text-left leading-none">
                                            ₹ {balance}
                                        </p>
                                    )}
                                </div>
                            </button>



                            {/* Spacer to push actions down */}
                            <div className="flex-1"></div>

                            <div className="px-2">
                                {/* <Invite /> */}
                            </div>

                            {/* <div className="w-full border-t border-black/15 my-3"></div> */}

                            <div className="px-2 mb-6">
                                <Support />
                            </div>

                            <div className="h-1 mx-auto w-16 bg-primary-400 rounded-full" />
                        </div>
                    </div>
                )}


            </div>
        </nav>
    );
}

/* ---------------- Nav Item ---------------- */

function NavItem({ to, icon: Icon, label, showDot }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `relative flex items-center gap-1.5 px-3 py-1.5 text-xs transition-all duration-200 ${
                    isActive
                        ? "text-primary-500 font-semibold"
                        : "text-text hover:text-primary-400 hover:bg-glass"
                }`
            }
        >
            {({ isActive }) => (
                <>
                    {/* ✅ ICON WRAPPER (IMPORTANT) */}
                    <div className="relative flex items-center justify-center">
                        <Icon size={18} />

                        {/* ✅ Perfectly aligned dot */}
                        <span
                            className={`
                                absolute -top-0.5 -right-0.5
                                h-2.5 w-2.5 rounded-full
                                transition-all duration-300 ease-out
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

                            {/* Solid */}
                            <span className="relative block h-2.5 w-2.5 rounded-full bg-main-gradient" />
                        </span>
                    </div>

                    {/* Label */}
                    <span className="hidden lg:inline">
                        {label}
                    </span>

                    {/* Active underline */}
                    <span
                        className={`pointer-events-none absolute -bottom-2 left-1 right-1 h-1 rounded-full bg-main-gradient transition-all duration-300 ${
                            isActive
                                ? "opacity-100 scale-x-100"
                                : "opacity-0 scale-x-0"
                        }`}
                    />
                </>
            )}
        </NavLink>
    );
}
