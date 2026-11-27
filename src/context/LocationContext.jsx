// src/context/LocationContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { getStoredLocation, setStoredLocation } from "../utils/locationStorage";
import { DEFAULT_LOCATION } from "../constants/defaultLocation";

const LocationContext = createContext(null);

export function LocationProvider({ children }) {
    const [location, setLocation] = useState(null);
    const [hydrated, setHydrated] = useState(false);

    // 🔹 Bootstrap location once
    useEffect(() => {
        const stored = getStoredLocation();

        if (stored) {
            setLocation(stored);
        } else {
            setStoredLocation(DEFAULT_LOCATION);
            setLocation(DEFAULT_LOCATION);
        }

        setHydrated(true);
    }, []);

    // 🔹 Update helper (single entry point)
    const updateLocation = (next) => {
        const updated = {
            ...next,
            updatedAt: Date.now()
        };

        setLocation(updated);
        setStoredLocation(updated);
    };

    return (
        <LocationContext.Provider
            value={{
                location,
                updateLocation,
                hydrated
            }}
        >
            {children}
        </LocationContext.Provider>
    );
}

export function useLocationContext() {
    const ctx = useContext(LocationContext);
    if (!ctx) {
        throw new Error("useLocationContext must be used inside LocationProvider");
    }
    return ctx;
}
