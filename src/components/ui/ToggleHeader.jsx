import { NavLink } from "react-router-dom";

export default function HeaderToggle() {
    return (
        <div className="flex justify-center mt-2 md:mt-6">
            <div
                className="relative flex items-center h-12 p-1 rounded-full bg-main-gradient"
            >

                {/* Apartments */}
                <ToggleItem to="/dashboard/myfeeds" label="My Feeds" />

                {/* Hotels */}
                <ToggleItem to="/dashboard/posts" label="My Posts" />
                
            </div>
        </div>
    );
}

/* ---------------- Toggle Item ---------------- */

function ToggleItem({ to, label }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => `relative z-10 flex items-center justify-center min-w-35 h-10 rounded-full text-sm font-semibold transition-all duration-300 ${isActive ? "bg-page text-primary-500 shadow-sm" : "text-white hover:opacity-90"}`}
        >
            {label}
        </NavLink>
    );
}
