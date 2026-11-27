// src/hooks/usePublicTasks.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPublicTasks } from "../api/tasks";
import useLocation from "../hooks/useLocation";

export default function usePublicTasks({
    search = "",
    radius = null,
    limit = 10,
}) {
    const { location } = useLocation();

    return useInfiniteQuery({
        queryKey: [
            "public-tasks",
            search,
            radius,
            location?.lat,
            location?.long,
            limit,
        ],

        queryFn: async ({ pageParam = 1 }) => {
            const response = await fetchPublicTasks({
                page: pageParam,
                limit,
                search,
                radius,

                // 📍 AUTO-INJECT LOCATION
                lat: location?.lat,
                long: location?.long,
            });

            const data = response?.data || {};

            return {
                tasks: data.tasks || [],
                page: data.page || pageParam,
                limit: data.limit || limit,
                hasMore: Boolean(data.hasMore),
            };
        },

        getNextPageParam: (lastPage) =>
            lastPage.hasMore ? lastPage.page + 1 : undefined,

        staleTime: 1000 * 60,
        keepPreviousData: true,
    });
}
