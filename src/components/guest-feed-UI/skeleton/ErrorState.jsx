 export const ErrorState = () => {
    return (
        <div className="bg-page mt-4 border border-borderc rounded-card p-6 text-center">
            <p className="text-sm text-text font-medium">
                Unable to load tasks
            </p>
            <p className="mt-1 text-xs text-muted">
                Please check your connection and try again.
            </p>
        </div>
    );
}
