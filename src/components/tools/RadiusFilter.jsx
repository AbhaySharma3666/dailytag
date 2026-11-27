export default function RadiusFilter({ value, onChange }) {
    const quickOptions = [
        { label: "100m", value: 0.1 },
        { label: "200m", value: 0.2 },
        { label: "500m", value: 0.5 },
    ];

    const isMeter = value < 1;

    return (
        <div className="flex flex-col gap-2">
            {/* Header */}
            <div className="flex items-center justify-between mb-1">
                <div>
                    <h3 className="text-lg sm:text-sm font-semibold text-text">
                        Distance
                    </h3>
                    <p className="text-sm sm:text-xs text-muted">
                        Show posts near you
                    </p>
                </div>

                <span
                    className="text-sm sm:text-[11px] font-medium px-2 py-0.5 rounded-full bg-main-gradient text-white shadow-sm"
                >
                    {isMeter ? `${value * 1000} m` : `${value} km`}
                </span>
            </div>

            {/* Quick select */}
            <div
                className="relative flex gap-1 p-0.5 rounded-card
                           bg-glass border border-glass backdrop-blur"
            >
                {quickOptions.map((opt) => {
                    const active = value === opt.value;

                    return (
                        <button
                            key={opt.value}
                            onClick={() => onChange(opt.value)}
                            className={`flex-1 py-1 text-[14px] sm:text-[11px] font-medium rounded-card
                                transition-all duration-150
                                ${active
                                    ? `
                                          bg-primary-500 text-white
                                          shadow-[0_0_0_1px_rgba(255,255,255,0.15)]
                                          `
                                    : `
                                          text-text
                                          hover:bg-glass
                                          `
                                }`}
                        >
                            {opt.label}
                        </button>
                    );
                })}
            </div>

            {/* Slider */}
            <div className="flex flex-col gap-0.5">
                <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={value < 1 ? 1 : value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="
                        w-full cursor-pointer
                        accent-accent-500
                        [&::-webkit-slider-thumb]:scale-90
                        [&::-webkit-slider-thumb]:transition-transform
                        hover:[&::-webkit-slider-thumb]:scale-100
                    "
                />


                <div className="flex justify-between text-md sm:text-[9px] text-muted px-0.5">
                    <span>1 km</span>
                    <span>20 km</span>
                </div>
            </div>

            {/* Helper text */}
            <p className="text-sm text-muted leading-tight sm:hidden">
                Based on your current location
            </p>
        </div>
    );
}
