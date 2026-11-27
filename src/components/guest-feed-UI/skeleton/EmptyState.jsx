export const EmptyState = () => {
    return (
        <div className="bg-page border border-borderc rounded-card p-6 text-center">
            <p className="text-sm text-text font-medium">
                No open tasks found
            </p>
            <p className="mt-1 text-xs text-muted">
                Check back later — new tasks appear frequently.
            </p>
        </div>
    );
}