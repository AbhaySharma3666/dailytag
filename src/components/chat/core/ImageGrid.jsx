const ImageGrid = ({ images, onPreview }) => {

    return (
        <div className="w-full overflow-hidden">

            {/* 1 */}
            {images.length === 1 && (
                <img
                    src={images[0].url}
                    onClick={() => onPreview(0)}
                    className="w-full max-h-55 object-cover rounded-lg"
                />
            )}

            {/* 2 */}
            {images.length === 2 && (
                <div className="grid grid-cols-2 gap-1">
                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img.url}
                            onClick={() => onPreview(i)}
                            className="w-full h-45 object-cover rounded-md"
                        />
                    ))}
                </div>
            )}

            {/* 3 */}
            {images.length === 3 && (
                <div className="flex flex-col gap-0.5">
                    <div className="grid grid-cols-2 gap-0.5">
                        {images.slice(0, 2).map((img, i) => (
                            <img
                                key={i}
                                src={img.url}
                                onClick={() => onPreview(i)}
                                className="w-full h-30 object-cover rounded-lg"
                            />
                        ))}
                    </div>

                    <img
                        src={images[2].url}
                        onClick={() => onPreview(2)}
                        className="w-full h-35 object-cover rounded-lg"
                    />
                </div>
            )}

            {/* 4 */}
            {images.length === 4 && (
                <div className="grid grid-cols-2 gap-0.5">
                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img.url}
                            onClick={() => onPreview(i)}
                            className="w-full h-30 object-cover rounded-lg"
                        />
                    ))}
                </div>
            )}

            {/* 5+ */}
            {images.length > 4 && (
                <div className="grid grid-cols-2 gap-0.5">
                    {images.slice(0, 4).map((img, i) => (
                        <div key={i} className="relative">
                            <img
                                src={img.url}
                                onClick={() => onPreview(i)}
                                className="w-full h-30 object-cover rounded-lg"
                            />

                            {i === 3 && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-lg font-semibold rounded-lg">
                                    +{images.length - 4}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default ImageGrid;