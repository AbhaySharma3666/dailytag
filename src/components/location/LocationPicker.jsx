import { useState, useMemo } from "react";
import { MapPin, Navigation } from "lucide-react";
import { PREDEFINED_LOCATIONS } from "../../constants/locations";
import useLocation from "../../hooks/useLocation";

export default function LocationPicker({ onClose }) {
    const { updateLocation } = useLocation();
    const [query, setQuery] = useState("");

    const locations = useMemo(() => {
        if (!query.trim()) return PREDEFINED_LOCATIONS;
        return PREDEFINED_LOCATIONS.filter(loc =>
            loc.name.toLowerCase().includes(query.toLowerCase()) ||
            loc.city?.toLowerCase().includes(query.toLowerCase()) ||
            loc.state?.toLowerCase().includes(query.toLowerCase())
        );
    }, [query]);

    const handleSelect = (loc) => {
        updateLocation({ lat: loc.lat, long: loc.long, city: loc.city, state: loc.state, country: loc.country, pincode: loc.pincode, landmark: loc.landmark || null, fullAddress: loc.fullAddress, source: "manual" });
        onClose?.();
    };

    return (
        <div className="p-4 space-y-5">

            {/* 🔍 Search */}
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search city or area" className="w-full rounded-xl border border-borderc bg-page px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/30" />

            {/* 📍 Results */}
            {locations.length === 0 && (
                <div className="py-6 text-center text-sm text-muted">No locations found</div>
            )}

            {/* 📍 Current Location */}
            <button disabled className="w-full flex items-center gap-3 rounded-xl border border-borderc px-4 py-3 bg-surface opacity-60 cursor-not-allowed pointer-events-none">
                <span className="h-9 w-9 flex items-center justify-center rounded-lg bg-primary-500/10">
                    <Navigation size={16} className="text-primary-500" />
                </span>
                <div className="text-left">
                    <div className="text-sm font-semibold text-text">Use current location</div>
                    <div className="text-xs text-muted">Currently unavailable</div>
                </div>
            </button>


            {/* 🌆 Popular Cities */}
            <div className="space-y-2">
                <div className="text-xs font-semibold text-muted uppercase tracking-wide">Popular places</div>
                <div className="grid grid-cols-3 gap-3">
                    {PREDEFINED_LOCATIONS.slice(0, 6).map(loc => (
                        <button key={loc.name} onClick={() => handleSelect(loc)} className="flex flex-col items-center gap-1 rounded-xl border border-borderc px-2 py-3 hover:bg-surface transition">
                            <MapPin size={14} className="text-primary-500" />
                            <span className="text-xs font-medium text-text truncate">{loc.landmark}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* 📃 Location List */}
            <div className="space-y-1">
                {locations.map(loc => (
                    <div key={loc.name} onClick={() => handleSelect(loc)} className="flex gap-3 rounded-xl px-3 py-2.5 cursor-pointer hover:bg-surface transition">
                        <MapPin size={16} className="mt-1 text-primary-500 shrink-0" />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-text">{loc.name}</span>
                            <span className="text-xs text-muted truncate">{loc.fullAddress}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
