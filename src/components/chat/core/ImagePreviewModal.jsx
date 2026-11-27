// import { useEffect, useRef } from "react";
// import { createPortal } from "react-dom";

// const ImagePreviewModal = ({ images, previewIndex, setPreviewIndex }) => {

//     const touchStartX = useRef(0);
//     const touchEndX = useRef(0);

//     /* 🔥 PRELOAD */
//     useEffect(() => {
//         if (previewIndex === null) return;

//         const preload = (src) => {
//             if (!src) return;
//             const img = new Image();
//             img.src = src;
//         };

//         preload(images[previewIndex + 1]?.url);
//         preload(images[previewIndex - 1]?.url);

//     }, [previewIndex, images]);

//     if (previewIndex === null) return null;

//     return createPortal(
//         <div className="fixed inset-0 z-9999 bg-black/95 flex items-center justify-center">

//             {/* CLOSE */}
//             <button
//                 onClick={() => setPreviewIndex(null)}
//                 className="absolute top-4 right-4 text-white text-2xl z-50"
//             >
//                 ✕
//             </button>

//             {/* SWIPE AREA */}
//             <div
//                 className="w-full h-full flex items-center justify-center"

//                 onTouchStart={(e) => {
//                     touchStartX.current = e.touches[0].clientX;
//                 }}

//                 onTouchEnd={(e) => {
//                     touchEndX.current = e.changedTouches[0].clientX;
//                     const diff = touchStartX.current - touchEndX.current;

//                     if (diff > 50 && previewIndex < images.length - 1) {
//                         setPreviewIndex(p => p + 1);
//                     }

//                     if (diff < -50 && previewIndex > 0) {
//                         setPreviewIndex(p => p - 1);
//                     }
//                 }}
//             >
//                 <img
//                     src={images[previewIndex]?.url}
//                     className="max-h-[90dvh] max-w-[90vw] object-contain pointer-events-none select-none"
//                     draggable={false}
//                 />
//             </div>

//             {/* INDEX */}
//             <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
//                 {previewIndex + 1} / {images.length}
//             </div>

//             {/* LEFT */}
//             {previewIndex > 0 && (
//                 <button
//                     onClick={() => setPreviewIndex(p => p - 1)}
//                     className="absolute left-4 text-white text-2xl"
//                 >
//                     ‹
//                 </button>
//             )}

//             {/* RIGHT */}
//             {previewIndex < images.length - 1 && (
//                 <button
//                     onClick={() => setPreviewIndex(p => p + 1)}
//                     className="absolute right-4 text-white text-2xl"
//                 >
//                     ›
//                 </button>
//             )}

//         </div>,
//         document.body
//     );
// };

// export default ImagePreviewModal;




import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const ImagePreviewModal = ({ images, previewIndex, setPreviewIndex }) => {

    const touchStartX = useRef(0);
    const currentTranslate = useRef(0);
    const prevTranslate = useRef(0);
    const velocity = useRef(0);
    const lastTime = useRef(0);

    const [translate, setTranslate] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const containerRef = useRef(null);

    /* 🔥 PRELOAD */
    useEffect(() => {
        if (previewIndex === null) return;

        const preload = (src) => {
            if (!src) return;
            const img = new Image();
            img.src = src;
        };

        preload(images[previewIndex + 1]?.url);
        preload(images[previewIndex - 1]?.url);

    }, [previewIndex, images]);

    if (previewIndex === null) return null;

    /* ================= TOUCH ================= */

    const handleTouchStart = (e) => {
        setIsDragging(true);
        touchStartX.current = e.touches[0].clientX;
        lastTime.current = Date.now();
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;

        const currentX = e.touches[0].clientX;
        const diff = currentX - touchStartX.current;

        const now = Date.now();
        velocity.current = diff / (now - lastTime.current + 1);
        lastTime.current = now;

        currentTranslate.current = prevTranslate.current + diff;

        // 🔥 EDGE RESISTANCE
        if (
            (previewIndex === 0 && currentTranslate.current > 0) ||
            (previewIndex === images.length - 1 && currentTranslate.current < 0)
        ) {
            currentTranslate.current *= 0.35;
        }

        setTranslate(currentTranslate.current);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);

        const threshold = window.innerWidth * 0.25;

        // 👉 momentum influence
        const momentum = velocity.current * 200;

        if (
            (translate + momentum < -threshold) &&
            previewIndex < images.length - 1
        ) {
            slideTo(previewIndex + 1);
        } else if (
            (translate + momentum > threshold) &&
            previewIndex > 0
        ) {
            slideTo(previewIndex - 1);
        } else {
            resetPosition();
        }
    };

    /* ================= ANIMATION ================= */

    const slideTo = (index) => {
        setTranslate(0);
        prevTranslate.current = 0;
        currentTranslate.current = 0;
        setPreviewIndex(index);
    };

    const resetPosition = () => {
        setTranslate(0);
        prevTranslate.current = 0;
        currentTranslate.current = 0;
    };

    /* ================= RENDER ================= */

    return createPortal(
        <div className="fixed inset-0 z-9999 bg-black/95 flex items-center justify-center overflow-hidden">

            {/* CLOSE */}
            <button
                onClick={() => setPreviewIndex(null)}
                className="absolute top-4 right-4 text-white text-2xl z-50"
            >
                ✕
            </button>

            {/* SLIDER */}
            <div
                ref={containerRef}
                className="w-full h-full flex items-center justify-center touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{
                        transform: `translateX(${translate}px)`
                    }}
                >
                    <img
                        src={images[previewIndex]?.url}
                        className="max-h-[90dvh] max-w-[90vw] object-contain pointer-events-none select-none"
                        draggable={false}
                    />
                </div>
            </div>

            {/* INDEX */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
                {previewIndex + 1} / {images.length}
            </div>

            {/* LEFT */}
            {previewIndex > 0 && (
                <button
                    onClick={() => slideTo(previewIndex - 1)}
                    className="absolute left-4 text-white text-2xl"
                >
                    ‹
                </button>
            )}

            {/* RIGHT */}
            {previewIndex < images.length - 1 && (
                <button
                    onClick={() => slideTo(previewIndex + 1)}
                    className="absolute right-4 text-white text-2xl"
                >
                    ›
                </button>
            )}

        </div>,
        document.body
    );
};

export default ImagePreviewModal;