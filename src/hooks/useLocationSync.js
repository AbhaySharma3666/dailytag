// src/hooks/useLocationSync.js
import { useEffect, useRef } from "react";
import { updateProfile } from "../api/private/userAccount";

export default function useLocationSync({ location, isLoggedIn }) {
  const lastSyncedRef = useRef(null);

  useEffect(() => {
    if (!isLoggedIn || !location) return;

    // Avoid duplicate PATCH
    if (lastSyncedRef.current === location.updatedAt) return;

    const payload = {
      lat: location.lat,
      long: location.long,
      city: location.city,
      state: location.state,
      country: location.country,
      pincode: location.pincode,
      fullAddress: location.fullAddress
      // landmark intentionally ignored (backend not ready)
    };

    updateProfile(payload)
      .then(() => {
        lastSyncedRef.current = location.updatedAt;
      })
      .catch(() => {
        // silent fail — retry on next change
      });
  }, [location, isLoggedIn]);
}
