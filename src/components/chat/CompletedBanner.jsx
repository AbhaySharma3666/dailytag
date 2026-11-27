export default function CompletedBanner() {
    return (
        <div className="sticky bottom-0 bg-page border-t border-borderc px-4 py-3 text-center">
            <div className="inline-flex flex-col items-center gap-0.5 px-4 py-2 rounded-card bg-money/10 text-money">
                <span className="text-sm font-semibold">
                    Task Completed
                </span>
                <span className="text-xs text-muted">
                    This chat is now read-only
                </span>
            </div>
        </div>
    );
}
