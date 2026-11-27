import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { NavLink } from "react-router-dom";
import light from "../../assets/image/LOGO/LogoLight.png";
import dark from "../../assets/image/LOGO/LogoDark.png";
import LocationCard from "../../components/location/LocationCard";


export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const Logo = theme === "light" ? light : dark;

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

    

    return (
        <nav className="w-full bg-page border-b border-borderc shadow-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-18 h-20 flex items-center justify-between">

                {/* LEFT — Logo */}
                <img
                    src={Logo}
                    alt="MyApp Logo"
                    className="w-25 object-contain"
                />

                {/* RIGHT GROUP (center menu + actions + hamburger) */}
                <div className="flex items-center gap-3 lg:gap-6">
                    {/* CENTER — Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10 text-text">
                        <NavItem to="/" label="Home" />
                        <NavItem to="/about" label="About" />
                    </div>

                    {/* Theme toggle */}
                    <button
                        onClick={toggleTheme} aria-label="Toggle theme"
                        className="hidden md:block p-2 rounded-card bg-glass border border-borderc transition-colors">
                        {theme === "light" ? (
                            <Moon size={20} className="text-primary-400" />
                        ) : (
                            <Sun size={20} className="text-primary-500" />
                        )}
                    </button>

                    <div className="md:-ml-2 md:-mr-8">
                        <LocationCard />
                    </div>

                    {/* RIGHT — Desktop Buttons */}
                    <div className="hidden md:flex items-center gap-6 border-l border-borderc pl-6">
                        <NavSideItem
                            to="/login"
                            className={({ isActive }) =>
                                `px-5 py-3 rounded-full font-semibold transition-all duration-100 ${isActive
                                    ? "text-text bg-surface"
                                    : "text-muted hover:bg-surface"
                                }`
                            }
                        >
                            Join now
                        </NavSideItem>


                        <NavSideItem
                            to="/register"
                            className={({ isActive }) =>
                                `px-5 py-2 border border-primary-500 rounded-full font-medium transition-all duration-100 ${isActive
                                    ? "bg-primary-400 text-white"
                                    : "text-primary-500 hover:bg-primary-500 hover:text-white"
                                }`
                            }
                        >
                            Sign in
                        </NavSideItem>

                    </div>

                    {/* HAMBURGER */}
                    <button
                        onClick={mobileOpen ? closeMenu : openMenu}
                        className="md:hidden text-text">
                        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>


            {/* MOBILE MENU */}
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
                        px-6 py-6 flex flex-col ${mobileOpen ? "animate-slideIn" : "animate-slideOut"}`}>

                        {/* CLOSE BUTTON */}
                        <button className="self-end mb-4" onClick={closeMenu}>
                            <X size={26} className="text-text" />
                        </button>

                        {/* NAV ITEMS (left aligned) */}
                        <div className="flex flex-col gap-4">
                            <MobileItem to="/" label="Home" onClick={closeMenu} />
                            <MobileItem to="/about" label="About" onClick={closeMenu} />
                        </div>

                        {/* Spacer to push actions down */}
                        <div className="flex-1"></div>

                        {/* ACTION BUTTONS - CENTERED */}
                        <div className="flex flex-col items-center gap-3 pb-4">

                            {/* JOIN NOW (ghost) */}
                            <MobileSideItem
                                to="/login"
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `w-10/12 py-2.5 text-center text-text rounded-full font-medium transition-all duration-300 ${isActive
                                        ? "bg-page shadow-md"
                                        : "border border-glass"
                                    }`
                                }
                            >
                                Join now
                            </MobileSideItem>

                            {/* SIGN IN (primary) */}
                            <MobileSideItem
                                to="/register"
                                onClick={closeMenu}
                                className="w-10/12 py-2.5 text-center rounded-full font-medium bg-primary-500 text-white transition-all duration-300"
                            >
                                Sign In
                            </MobileSideItem>

                        </div>

                    </div>
                </div>
            )}
        </nav>
    )
}


/* ========== Reusable Components ========== */
function NavItem({ label, to, replace = false }) {
    return (
        <NavLink
            to={to}
            replace={replace}
            className={({ isActive }) =>
                `transition font-medium ${isActive ? "text-primary-500" : "text-text hover:text-primary-500"
                }`
            }
        >
            {label}
        </NavLink>
    );
}

function NavSideItem({ children, className, to }) {
    return (
        <NavLink
            to={to}
            className={className}
        >
            {children}
        </NavLink>
    );
}




function MobileItem({ label, to, onClick }) {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) =>
                `flex items-center text-lg font-medium transition ${isActive ? "text-primary-500" : "text-text hover:text-primary-500"
                }`
            }
        >
            {label}
        </NavLink>
    );
}

function MobileSideItem({ children, className, to, onClick }) {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={className}
        >
            {children}
        </NavLink>
    );
}