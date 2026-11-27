import { useState, useCallback } from "react";
import { updateProfile } from "../api/private/userAccount";
import { useAuth } from "../context/AuthProvider";

export function useUserProfile() {
    const {
        profile,
        profileLoading,
        updateProfileInContext,
        refreshProfile,
    } = useAuth();

    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Build clean FormData body
     */
    const buildFormData = (form) => {
        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (value === undefined || value === null) return;

            // Skip empty strings (except avatar file)
            if (value === "" && key !== "avatar") return;

            // Convert lat/long properly
            if ((key === "lat" || key === "long") && value !== "") {
                formData.append(key, Number(value));
                return;
            }

            formData.append(key, value);
        });

        return formData;
    };

    /**
     * Update profile
     */
    const update = useCallback(
        async (partial, onProgress) => {
            setUpdating(true);
            setError(null);

            try {
                const formData = buildFormData(partial);

                const updatedUser = await updateProfile(
                    formData,
                    onProgress
                );

                // ✅ Sync context with backend response
                if (updatedUser) {
                    updateProfileInContext(updatedUser);
                }

                return updatedUser;
            } catch (err) {
                setError(err);
                throw err;
            } finally {
                setUpdating(false);
            }
        },
        [updateProfileInContext]
    );

    return {
        profile,
        loading: profileLoading,
        updating,
        error,
        refresh: refreshProfile,
        update,
    };
}

export default useUserProfile;