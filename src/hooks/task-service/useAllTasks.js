import { useState, useCallback, useMemo } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { fetchTasks, acceptTask as apiAcceptTask } from "../../api/private/tasksService";
import useLocation from "../../hooks/useLocation";

export default function useAllTasks() {
    const queryClient = useQueryClient();
    const { location } = useLocation();

    const [search, setSearch] = useState("");
    const [radius, setRadius] = useState(5);
    const [acceptingId, setAcceptingId] = useState(null);

    const sortBy = "created_at_desc";

    const queryKey = useMemo(
        () => [
            "private-tasks",
            search,
            radius,
            sortBy,
            location?.lat,
            location?.long,
        ],
        [search, radius, sortBy, location?.lat, location?.long]
    );

    const {
        data,
        isLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        queryKey,
        initialPageParam: 1,
        queryFn: async ({ pageParam }) => {
            const res = await fetchTasks({
                page: pageParam,
                limit: 20,
                search,
                radius,
                sort_by: sortBy,
                lat: location?.lat,
                long: location?.long,
            });

            return {
                tasks: res.tasks || [],
                page: res.page || pageParam,
                hasMore: Boolean(res.hasMore),
            };
        },
        getNextPageParam: (lastPage) =>
            lastPage.hasMore ? lastPage.page + 1 : undefined,
        staleTime: 60 * 1000,
        keepPreviousData: true,
    });

    const tasks = useMemo(() => {
        return (
            data?.pages
                ?.flatMap((page) => page.tasks)
                ?.filter((task) => task.status === "OPEN") || []
        );
    }, [data]);

    const acceptTask = useCallback(async (taskId) => {
        if (!taskId || acceptingId) return;

        setAcceptingId(taskId);

        const previousData = queryClient.getQueryData(queryKey);

        try {
            // ✅ wait backend FIRST
            await apiAcceptTask(taskId);

            // ✅ THEN update UI immediately
            queryClient.setQueryData(queryKey, (oldData) => {
                if (!oldData) return oldData;

                return {
                    ...oldData,
                    pages: oldData.pages.map((page) => ({
                        ...page,
                        tasks: page.tasks.filter(
                            (task) => task._id !== taskId
                        ),
                    })),
                };
            });

        } catch (err) {
            queryClient.setQueryData(queryKey, previousData);

            throw (
                err?.response?.data?.message ||
                err?.message ||
                "Failed to accept task"
            );
        } finally {
            setAcceptingId(null);
        }
    }, [acceptingId, queryClient, queryKey]);

    return {
        tasks,
        loading: isLoading,

        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,

        acceptTask,
        acceptingId,

        search,
        setSearch,
        radius,
        setRadius,
    };
}