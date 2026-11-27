export default function RadiusFilter({ value, onChange }) {
    const OPTIONS = [
        { label: "2 km", value: 2 },
        { label: "5 km", value: 5 },
        { label: "10 km", value: 10 },
        { label: "20 km", value: 20 },
    ];

    return (
        <div className="flex flex-col gap-3">
            {/* Header + current value */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-text">
                        Distance
                    </h3>
                    <p className="text-xs text-muted">
                        Show posts near you
                    </p>
                </div>

                <span className="text-xs font-medium bg-muted/30 text-text px-2 py-0.5 rounded-full">
                    {value} km
                </span>
            </div>

            {/* Segmented control */}
            <div className="flex bg-muted/20 gap-2 rounded-lg py-1">
                {OPTIONS.map((opt) => {
                    const active = value === opt.value;

                    return (
                        <button
                            key={opt.value}
                            onClick={() => onChange(opt.value)}
                            className={`flex-1 py-1.5 text-xs font-medium shadow-md rounded-md transition-all
                                ${active
                                    ? "bg-primary-500 text-white shadow-sm"
                                    : "text-text hover:bg-muted/40"
                                }
                            `}
                        >
                            {opt.label}
                        </button>
                    );
                })}
            </div>

            {/* Helper text */}
            <p className="text-[11px] text-muted leading-tight">
                Based on your current location
            </p>
        </div>
    );
}
