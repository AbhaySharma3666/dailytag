export const SkeletonTaskCard = () => {
    return (
        <div className="bg-page md:rounded-lg border border-borderc p-4">
            <div className="flex flex-col gap-3 animate-pulse">

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-surface" />
                        <div className="space-y-1">
                            <div className="h-3 w-24 bg-surface rounded" />
                            <div className="h-2 w-16 bg-surface rounded" />
                        </div>
                    </div>
                    <div className="h-3 w-12 bg-surface rounded" />
                </div>

                <div className="space-y-2">
                    <div className="h-3 w-3/4 bg-surface rounded" />
                    <div className="h-3 w-full bg-surface rounded" />
                </div>

                <div className="flex gap-2">
                    <div className="h-5 w-14 bg-surface rounded-full" />
                    <div className="h-5 w-12 bg-surface rounded-full" />
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-borderc">
                    <div className="h-3 w-24 bg-surface rounded" />
                    <div className="h-3 w-10 bg-surface rounded" />
                </div>

            </div>
        </div>
    );
}