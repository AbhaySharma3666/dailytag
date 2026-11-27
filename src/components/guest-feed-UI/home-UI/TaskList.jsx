// src/components/public-tasks/TaskList.jsx
import { EmptyState } from "../skeleton/EmptyState";
import { ErrorState } from "../skeleton/ErrorState";
import { SkeletonTaskCard } from "../skeleton/SkeletonTaskCard";
import TaskCard from "./TaskCard";

export default function TaskList({ query }) {
    const {
        data,
        isLoading,
        isError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = query;

    if (isLoading) {
        return (
            <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                    <SkeletonTaskCard key={i} />
                ))}
            </div>
        );
    }

    if (isError) {
        return <ErrorState />;
    }

    const pages = data?.pages || [];
    const tasks = pages.flatMap((p) => p.tasks);

    if (tasks.length === 0) {
        return <EmptyState />;
    }

    return (
        <div className="space-y-2">
            {tasks.map((task) => (
                <TaskCard key={task._id} task={task} />
            ))}

            {hasNextPage && (
                <button
                    onClick={fetchNextPage}
                    disabled={isFetchingNextPage}
                    className="mx-auto block mt-2 px-4 py-2 rounded-card border border-button bg-surface text-text text-sm font-medium hover:opacity-90 disabled:opacity-50 transition"
                >
                    {isFetchingNextPage ? "Loading..." : "Load more"}
                </button>
            )}
        </div>
    );
}
