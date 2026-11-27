import { useState, useMemo, useRef, useEffect } from "react";
import { MapPin, ChevronDown, X } from "lucide-react";
import { PREDEFINED_LOCATIONS } from "../../constants/locations";
import { motion, AnimatePresence } from "framer-motion";

export default function TaskLocationSelect({ value, onChange }) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const ref = useRef(null);

    // Close on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const locations = useMemo(() => {
        if (!query.trim()) return PREDEFINED_LOCATIONS;
        return PREDEFINED_LOCATIONS.filter((loc) =>
            loc.name.toLowerCase().includes(query.toLowerCase()) ||
            loc.city?.toLowerCase().includes(query.toLowerCase()) ||
            loc.state?.toLowerCase().includes(query.toLowerCase())
        );
    }, [query]);

    const handleSelect = (loc) => {
        onChange(loc);
        setOpen(false);
        setQuery("");
    };

    const clearSelection = () => {
        onChange(null);
    };

    return (
        <div className="relative" ref={ref}>
            {/* Trigger */}
            <div
                onClick={() => setOpen((p) => !p)}
                className="bg-surface border border-borderc rounded-lg p-4 cursor-pointer hover:bg-surface/70 transition"
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-2">
                        <MapPin size={18} className="text-primary-500 mt-1" />
                        <div>
                            <div className="text-sm font-medium text-text">
                                Task Location <span className="text-red-500">*</span>
                            </div>
                            <div className="text-sm text-muted">
                                {value ? value.fullAddress : "Select location"}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {value && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    clearSelection();
                                }}
                                className="p-1 rounded hover:bg-surface"
                            >
                                <X size={14} />
                            </button>
                        )}
                        <ChevronDown size={16} />
                    </div>
                </div>
            </div>

            {/* Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -8 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -8 }}
                        transition={{
                            duration: 0.25,
                            ease: "easeOut"
                        }}
                        className="mt-2 w-full bg-page border border-borderc rounded-xl shadow-lg overflow-hidden"
                    >
                        {/* Search */}
                        <div className="p-3 border-b border-borderc">
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search city or area"
                                className="w-full rounded-lg border border-borderc bg-page px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/30"
                            />
                        </div>

                        <div className="h-64 lg:h-72 overflow-y-auto">
                            {locations.length === 0 && (
                                <div className="p-4 text-sm text-muted text-center">
                                    No locations found
                                </div>
                            )}

                            {locations.map((loc) => (
                                <div
                                    key={loc.name}
                                    onClick={() => handleSelect(loc)}
                                    className="flex gap-3 px-4 py-3 cursor-pointer hover:bg-surface transition"
                                >
                                    <MapPin size={16} className="mt-1 text-primary-500 shrink-0" />
                                    <div>
                                        <div className="text-sm font-medium text-text">
                                            {loc.name}
                                        </div>
                                        <div className="text-xs text-muted truncate">
                                            {loc.fullAddress}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}