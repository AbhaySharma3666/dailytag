import { useEffect, useRef } from "react";
import useAssignedTasks from "../../../hooks/task-service/useAssignedTasks";

import TaskListAssigned from "../../../components/tasks/assignedtask/TaskListAssigned";
import TaskCardAssigned from "../../../components/tasks/assignedtask/TaskCardAssigned";

export default function AssignedDashboard() {
    const {
        tasks,
        loading,
        refreshing,
        loadingMore,
        fetchNextPage,
        hasNextPage,
    } = useAssignedTasks();

    const loadMoreRef = useRef(null);

    /* 🌀 Infinite Scroll Observer */
    useEffect(() => {
        if (!hasNextPage || loadingMore) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) fetchNextPage();
            },
            { threshold: 0.3 }
        );

        const el = loadMoreRef.current;
        if (el) observer.observe(el);

        return () => {
            if (el) observer.unobserve(el);
            observer.disconnect();
        };
    }, [hasNextPage, loadingMore, fetchNextPage]);

    return (
        <div className="max-w-3xl px-2 mx-auto space-y-2 md:space-y-4 pt-2 md:pt-6 pb-32 md:pb-16 ">
            {/* ================= HEADER ================= */}
            <div className="bg-page border border-borderc rounded-card px-5 py-4 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h2 className="text-lg font-semibold text-text">My Feeds</h2>
                        <p className="text-sm text-muted hidden md:block">
                            Your accepted posts track progress and manage collaboration.
                        </p>
                    </div>
                    <div className="shrink-0 px-3 py-1.5 rounded-full bg-surface border border-borderc text-xs font-medium text-muted">
                        User Dashboard
                    </div>
                </div>
            </div>

            {/* ================= LIST ================= */}
            <TaskListAssigned
                items={tasks}
                loading={loading}
                refreshing={refreshing}
                renderItem={(task) => (
                    <TaskCardAssigned task={{ ...task }} />
                )}
            />

            {/* 👇 Scroll trigger */}
            <div ref={loadMoreRef} />

            {/* ⏳ Pagination Loader */}
            {loadingMore && (
                <div className="pb-3 md:py-4 pt-1 text-center text-sm text-muted">
                    Loading more tasks…
                </div>
            )}

            {/* 🚫 No more data */}
            {!hasNextPage && tasks.length > 0 && (
                <div className="pb-3 md:py-4 pt-1 text-center text-xs text-muted">
                    You’ve reached the end
                </div>
            )}
        </div>
    );
}