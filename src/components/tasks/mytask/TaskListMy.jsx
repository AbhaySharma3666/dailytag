function SkeletonMyTask() {
    return (
        <div
            className="bg-page border border-borderc rounded-card p-4 shadow-sm animate-pulse flex flex-col gap-3"
        >
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-surface border border-borderc shrink-0" />

                    {/* Title + description */}
                    <div className="flex-1 min-w-0 space-y-1">
                        <div className="h-3 w-3/4 bg-surface rounded" />
                        <div className="h-3 w-full bg-surface rounded" />
                        <div className="h-3 w-5/6 bg-surface rounded" />
                    </div>
                </div>

                {/* Status */}
                <div className="h-5 w-20 bg-surface rounded-full shrink-0" />
            </div>

            {/* ================= TAGS ================= */}
            <div className="flex gap-1.5">
                <div className="h-4 w-16 bg-surface rounded-full" />
                <div className="h-4 w-12 bg-surface rounded-full" />
                <div className="h-4 w-14 bg-surface rounded-full" />
            </div>

            {/* ================= META ================= */}
            <div className="flex items-center gap-3">
                <div className="h-3 w-28 bg-surface rounded" />
                <div className="h-3 w-20 bg-surface rounded" />
            </div>

            {/* ================= FOOTER ================= */}
            <div className="pt-2 mt-1 flex justify-end gap-2 border-t border-borderc">
                <div className="h-7 w-20 rounded-full bg-surface border border-borderc" />
            </div>
        </div>

    );
}

export default function TaskListMy({ items = [], loading, renderItem }) {
    if (loading) {
        return (
            <div className="space-y-2 md:space-y-4">
                <SkeletonMyTask />
                <SkeletonMyTask />
            </div>
        );
    }

    if (!items.length) {
        return (
            <div
                className="
                bg-page
                border border-borderc
                rounded-card
                px-6 py-12
                text-center
            "
            >
                <div
                    className="
                    w-14 h-14
                    mx-auto
                    rounded-full
                    bg-surface
                    border border-borderc
                    flex items-center justify-center
                    text-primary-500
                    mb-4
                "
                >
                    📋
                </div>

                <h3 className="text-base font-semibold text-text mb-1">
                    No tasks created yet
                </h3>

                <p className="text-sm text-muted max-w-sm mx-auto">
                    You haven’t created any tasks yet. Once you post a task, it will
                    appear here for you to manage and track progress.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-2 md:space-y-4">
            {items.map(task => (
                <div key={task._id}>
                    {renderItem(task)}
                </div>
            ))}
        </div>
    );
}
