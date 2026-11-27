// src/hooks/task-service/useMyTasks.js
import { useState, useCallback, useMemo } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchTasks,
  deleteTask as apiDeleteTask,
} from "../../api/private/tasksService";
import { useAuth } from "../../context/AuthProvider";

export default function useMyTasks() {
  const { user } = useAuth();
  const userId = user?._id;

  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState(null);

  /* ================= SORT ================= */
  const sortBy = "created_at_desc";

  /* ================= QUERY KEY ================= */
  const queryKey = useMemo(
    () => ["my-tasks", userId, sortBy],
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
  } = useInfiniteQuery({
    queryKey,
    enabled: !!userId, // wait until auth ready

    initialPageParam: 1,

    queryFn: async ({ pageParam }) => {
      const res = await fetchTasks({
        page: pageParam,
        limit: 20,
        sort_by: sortBy,
        // 🔥 If backend supports it, uncomment:
        creatorId: userId,
      });

      // 🔒 If backend does NOT filter by creator
      const myTasks = (res?.tasks || []).filter(
        (task) => String(task?.creatorId?._id) === String(userId)
      );

      return {
        tasks: myTasks,
        page: res?.page ?? pageParam,
        hasMore: Boolean(res?.hasMore),
      };
    },

    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,

    staleTime: 60 * 1000,        // 1 min fresh
    gcTime: 5 * 60 * 1000,      // cache for 5 mins
    refetchOnWindowFocus: false // prevents annoying flicker
  });

  /* ================= FLATTENED DATA ================= */
  const tasks = useMemo(
    () => data?.pages?.flatMap((page) => page.tasks) ?? [],
    [data]
  );

  /* ================= DELETE TASK ================= */
  const deleteTask = useCallback(
    async (taskId) => {
      if (!taskId || deletingId) {
        return { success: false };
      }

      setDeletingId(taskId);

      try {
        await apiDeleteTask(taskId);

        // 🔄 Invalidate only this user's tasks
        await queryClient.invalidateQueries({ queryKey });

        return { success: true };
      } catch (err) {
        return {
          success: false,
          message:
            err?.response?.data?.message ||
            err?.message ||
            "Failed to delete task",
        };
      } finally {
        setDeletingId(null);
      }
    },
    [deletingId, queryClient, queryKey]
  );

  /* ================= LOADING STATES ================= */
  const loading = isLoading;
  const refreshing = isFetching && !isFetchingNextPage;
  const loadingMore = isFetchingNextPage;

  /* ================= PUBLIC API ================= */
  return {
    tasks,

    loading,        // first load only
    refreshing,     // background refetch
    loadingMore,    // infinite scroll loader

    fetchNextPage,
    hasNextPage,

    deleteTask,
    deletingId,
  };
}