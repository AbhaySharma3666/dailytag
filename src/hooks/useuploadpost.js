import { useState, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createTask } from "../api/private/post";

export default function useCreateTask() {
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const validate = (payload) => {
        const errs = {};

        if (!payload.title || payload.title.trim().length < 3)
            errs.title = "Title must be at least 3 characters";

        if (!payload.description || payload.description.trim().length < 5)
            errs.description = "Description must be at least 5 characters";

        if (!payload.amount || Number.isNaN(Number(payload.amount)))
            errs.amount = "Valid amount required";

        if (!payload.lat || !payload.long)
            errs.location = "Location unavailable";

        return errs;
    };

    const submit = useCallback(
        async (payload) => {
            setLoading(true);
            setError(null);

            try {
                // ✅ validation
                const validation = validate(payload);
                if (Object.keys(validation).length) {
                    setError({ validation });
                    setLoading(false);
                    return { ok: false, error: { validation } };
                }

                // ✅ request body
                const body = {
                    title: payload.title,
                    description: payload.description,
                    amount: Number(payload.amount),
                    currency: payload.currency || "INR",
                    tags: payload.tags || [],
                    category: payload.category || "",
                    deadline: payload.deadline || null,

                    // 📍 location
                    lat: payload.lat,
                    long: payload.long,
                    city: payload.city,
                    state: payload.state,
                    country: payload.country,
                    pincode: payload.pincode,
                    fullAddress: payload.fullAddress,
                };

                // ✅ create task
                const res = await createTask(body);

                // 🔥 PRODUCTION STANDARD
                toast.success("Task posted successfully");

                // 🔥 invalidate feeds (auto refetch)
                queryClient.invalidateQueries({
                    queryKey: ["private-tasks"],
                });

                setLoading(false);
                return { ok: true, data: res };
            } catch (err) {
                const message =
                    err?.response?.data?.message ||
                    err?.message ||
                    "Failed to create task";

                setError({ message });
                toast.error(message);

                setLoading(false);
                return { ok: false, error: err };
            }
        },
        [queryClient]
    );

    return { loading, error, submit };
}
