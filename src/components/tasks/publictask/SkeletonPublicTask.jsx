export default function SkeletonPublicTask() {
    return (
        <div
            className="
                bg-page
                border border-borderc
                rounded-card
                p-5
                shadow-md
                animate-pulse
            "
        >
            {/* ================= HEADER ================= */}
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Avatar */}
                    <div className="
                        w-11 h-11
                        rounded-full
                        bg-surface
                        border border-borderc
                    " />

                    {/* Title + desc */}
                    <div className="flex-1 min-w-0">
                        <div className="h-4 w-3/4 rounded bg-surface mb-2" />
                        <div className="h-3 w-full rounded bg-surface mb-1.5" />
                        <div className="h-3 w-5/6 rounded bg-surface" />
                    </div>
                </div>

                {/* Amount */}
                <div className="shrink-0 text-right">
                    <div className="h-5 w-14 rounded bg-surface mb-1" />
                    <div className="h-3 w-10 rounded bg-surface ml-auto" />
                </div>
            </div>

            {/* ================= META ================= */}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                <div className="h-3 w-24 rounded bg-surface" />
                <div className="h-3 w-28 rounded bg-surface" />
                <div className="h-3 w-20 rounded bg-surface" />
            </div>

            {/* ================= TAGS ================= */}
            <div className="mt-3 flex gap-2">
                <div className="h-5 w-16 rounded-full bg-surface" />
                <div className="h-5 w-14 rounded-full bg-surface" />
                <div className="h-5 w-12 rounded-full bg-surface" />
            </div>

            {/* ================= FOOTER ================= */}
            <div className="mt-4 pt-2 flex items-center justify-between gap-4 border-t border-borderc">
                <div className="flex-1 min-w-0">
                    <div className="h-3 w-16 rounded bg-surface mb-1" />
                    <div className="h-4 w-32 rounded bg-surface mb-1" />
                    <div className="h-3 w-24 rounded bg-surface" />
                </div>

                {/* CTA */}
                <div className="h-9 w-20 rounded-full bg-surface border border-borderc" />
            </div>
        </div>
    );
}
