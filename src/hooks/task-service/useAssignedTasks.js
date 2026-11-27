// src/hooks/task-service/useAssignedTasks.js
import { useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchTasks } from "../../api/private/tasksService";
import { useAuth } from "../../context/AuthProvider";

/* ================= SORT CONSTANT ================= */
export const TASK_SORT = {
    PRICE_ASC: "price_asc",
    PRICE_DESC: "price_desc",
    DISTANCE_ASC: "distance_asc",
    DISTANCE_DESC: "distance_desc",
    DATE_ASC: "date_asc",
    DATE_DESC: "date_desc",
    CREATED_ASC: "created_at_asc",
    CREATED_DESC: "created_at_desc",
    UPDATED_DESC: "updated_at_desc",
};

export default function useAssignedTasks() {
    const { user } = useAuth();
    const userId = user?._id;

    /* ================= SORT ================= */
    const sortBy = TASK_SORT.DATE_ASC;

    /* ================= QUERY KEY ================= */
    const queryKey = useMemo(
        () => ["assigned-tasks", userId, sortBy],
        [userId, sortBy]
    );

    /* ================= QUERY ================= */
    const {
        data,
        isLoading,
        isFetching,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
        refetch,
        error,
    } = useInfiniteQuery({
        queryKey,
        enabled: !!userId,

        initialPageParam: 1,

        queryFn: async ({ pageParam }) => {
            const res = await fetchTasks({
                page: pageParam,
                limit: 20,
                sort_by: sortBy,
                // 🔥 If backend supports:
                // acceptedBy: userId
            });

            const assignedTasks = (res?.tasks || []).filter(
                (t) =>
                    t?.acceptedBy?._id &&
                    String(t.acceptedBy._id) === String(userId) &&
                    ["ACCEPTED", "IN_PROGRESS", "COMPLETED"].includes(t.status)
            );

            return {
                tasks: assignedTasks,
                page: res?.page ?? pageParam,
                hasMore: Boolean(res?.hasMore),
            };
        },

        getNextPageParam: (lastPage) =>
            lastPage.hasMore ? lastPage.page + 1 : undefined,

        staleTime: 60 * 1000,          // 1 minute fresh
        gcTime: 5 * 60 * 1000,        // cache for 5 minutes
        refetchOnWindowFocus: false,  // prevent flicker
    });

    /* ================= FLATTEN DATA ================= */
    const tasks = useMemo(
        () => data?.pages?.flatMap((page) => page.tasks) ?? [],
        [data]
    );

    /* ================= LOADING STATES ================= */
    const loading = isLoading;
    const refreshing = isFetching && !isFetchingNextPage;
    const loadingMore = isFetchingNextPage;

    /* ================= PUBLIC API ================= */
    return {
        tasks,

        loading,        // first load
        refreshing,     // background refetch
        loadingMore,    // pagination

        fetchNextPage,
        hasNextPage,

        reload: refetch,
        error,
    };
}