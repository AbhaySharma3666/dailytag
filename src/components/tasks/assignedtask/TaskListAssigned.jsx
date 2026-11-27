function SkeletonAssignedCard() {
    return (
        <div
            className="
        bg-page
        border border-borderc
        rounded-card
        p-5
        shadow-md
        animate-pulse
        flex flex-col gap-4
    "
        >
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                    {/* Avatar */}
                    <div className="w-11 h-11 rounded-full bg-surface border border-borderc shrink-0" />

                    {/* Title + creator */}
                    <div className="flex-1 min-w-0 space-y-1">
                        <div className="h-4 w-3/4 bg-surface rounded" />
                        <div className="h-3 w-1/2 bg-surface rounded" />
                    </div>
                </div>

                {/* Status */}
                <div className="h-5 w-20 rounded-full bg-surface border border-borderc shrink-0" />
            </div>

            {/* ================= DESCRIPTION ================= */}
            <div className="space-y-2">
                <div className="h-3 w-full bg-surface rounded" />
                <div className="h-3 w-5/6 bg-surface rounded" />
            </div>

            {/* ================= META ================= */}
            <div className="flex items-center gap-x-4 gap-y-2">
                <div className="h-3 w-40 bg-surface rounded" />
                <div className="h-3 w-24 bg-surface rounded" />
            </div>

            {/* ================= FOOTER ================= */}
            <div className="pt-3 mt-1 flex justify-end border-t border-borderc">
                <div className="h-9 w-28 rounded-full bg-surface border border-borderc" />
            </div>
        </div>

    );
}

export default function TaskListAssigned({ items = [], loading, renderItem }) {
    if (loading) {
        return (
            <div className="space-y-2 md:space-y-4">
                <SkeletonAssignedCard />
                <SkeletonAssignedCard />
            </div>
        );
    }

    if (!items || items.length === 0) {
        return (
            <div className="bg-page border border-borderc rounded-card px-6 py-12 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-surface border border-borderc flex items-center justify-center text-primary-500 mb-4">
                    🤝
                </div>
                <h3 className="text-base font-semibold text-text mb-1">
                    No accepted tasks yet
                </h3>
                <p className="text-sm text-muted max-w-sm mx-auto">
                    You haven’t accepted any tasks yet. Once you accept a task, it will
                    appear here so you can track progress and communicate with the task owner.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-2 md:space-y-4">
            {items.map((item) => (
                <div key={item._id}>{renderItem(item)}</div>
            ))}
        </div>
    );
}

