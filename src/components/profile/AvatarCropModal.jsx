// import { useState, useCallback } from "react";
// import Cropper from "react-easy-crop";
// import imageCompression from "browser-image-compression";
// import { X, Check } from "lucide-react";
// import { createPortal } from "react-dom";

// function createImage(url) {
//     return new Promise((resolve, reject) => {
//         const image = new Image();
//         image.onload = () => resolve(image);
//         image.onerror = reject;
//         image.crossOrigin = "anonymous";
//         image.src = url;
//     });
// }

// async function getCroppedImg(imageSrc, crop) {
//     const image = await createImage(imageSrc);
//     const canvas = document.createElement("canvas");
//     const ctx = canvas.getContext("2d");

//     canvas.width = crop.width;
//     canvas.height = crop.height;

//     ctx.drawImage(
//         image,
//         crop.x,
//         crop.y,
//         crop.width,
//         crop.height,
//         0,
//         0,
//         crop.width,
//         crop.height
//     );

//     return new Promise((resolve) => {
//         canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.95);
//     });
// }

// export default function AvatarCropModal({ image, onClose, onComplete }) {
//     const [crop, setCrop] = useState({ x: 0, y: 0 });
//     const [zoom, setZoom] = useState(1);
//     const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
//     const [processing, setProcessing] = useState(false);

//     const onCropComplete = useCallback((_, croppedPixels) => {
//         setCroppedAreaPixels(croppedPixels);
//     }, []);

//     const handleDone = async () => {
//         if (!croppedAreaPixels) return;

//         setProcessing(true);

//         const croppedBlob = await getCroppedImg(image, croppedAreaPixels);

//         const compressed = await imageCompression(croppedBlob, {
//             maxSizeMB: 0.4,
//             maxWidthOrHeight: 512,
//             useWebWorker: true,
//         });

//         setProcessing(false);
//         onComplete(compressed);
//     };

//     return createPortal(
//         <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center">

//             {/* Modal Card */}
//             {/* Modal Card */}
//             <div className="
//                 w-[92%]
//                 max-w-md
//                 bg-page
//                 rounded-2xl
//                 shadow-2xl
//                 border border-borderc
//                 overflow-hidden
//                 animate-fadeIn
//             ">

//                 {/* Header */}
//                 <div className="flex items-center justify-between px-4 py-3 border-b border-borderc">
//                     <h3 className="text-sm font-semibold text-text">
//                         Adjust Avatar
//                     </h3>

//                     <button
//                         onClick={onClose}
//                         className="p-1 rounded-full hover:bg-surface transition"
//                     >
//                         <X size={18} />
//                     </button>
//                 </div>

//                 {/* Crop Area */}
//                 <div className="relative w-full h-72 bg-surface">
//                     <Cropper
//                         image={image}
//                         crop={crop}
//                         zoom={zoom}
//                         aspect={1}
//                         cropShape="round"
//                         showGrid={false}
//                         zoomWithScroll={true}
//                         onCropChange={setCrop}
//                         onZoomChange={setZoom}
//                         onCropComplete={onCropComplete}
//                     />

//                     {processing && (
//                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                             <div className="text-white text-xs animate-pulse">
//                                 Processing...
//                             </div>
//                         </div>
//                     )}
//                 </div>

//                 {/* ✨ Glass Compact Control Bar */}
//                 <div className="
//                     mx-4 my-3
//                     px-3 py-2
//                     rounded-xl
//                     bg-red-500
//                     backdrop-blur-md
//                     border border-white/10
//                     shadow-inner
//                 ">

//                     <div className="flex items-center gap-3">

//                         <span className="text-[11px] text-text/60 whitespace-nowrap">
//                             Zoom
//                         </span>

//                         <input
//                             type="range"
//                             min={1}
//                             max={3}
//                             step={0.1}
//                             value={zoom}
//                             onChange={(e) => setZoom(Number(e.target.value))}
//                             className="
//                                 flex-1
//                                 h-1
//                                 bg-white/20
//                                 rounded-full
//                                 appearance-none
//                                 cursor-pointer
//                                 accent-primary-500
//                             "
//                         />

//                         <span className="text-[11px] text-text/60 w-8 text-right">
//                             {zoom.toFixed(1)}x
//                         </span>

//                     </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex justify-end gap-3 px-4 py-3 border-t border-borderc">
//                     <button
//                         onClick={onClose}
//                         className="px-4 py-2 text-sm rounded-lg bg-glass text-text hover:opacity-80"
//                     >
//                         Cancel
//                     </button>

//                     <button
//                         onClick={handleDone}
//                         disabled={processing}
//                         className="
//                             px-4 py-2 text-sm
//                             rounded-lg
//                             bg-primary-500
//                             text-white
//                             hover:bg-primary-600
//                             transition
//                             disabled:opacity-50
//                         "
//                     >
//                         Apply
//                     </button>
//                 </div>
//             </div>
//         </div>,
//         document.getElementById("modal-root")
//     );
// }





import { useState, useCallback, useEffect, useMemo } from "react";
import Cropper from "react-easy-crop";
import imageCompression from "browser-image-compression";
import { X, Check, Plus, Minus } from "lucide-react";
import { createPortal } from "react-dom";

function createImage(url) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.crossOrigin = "anonymous";
        image.src = url;
    });
}

async function getCroppedImg(imageSrc, crop) {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
    );

    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (!blob) {
                reject(new Error("Canvas is empty"));
                return;
            }
            resolve(blob);
        }, "image/jpeg", 0.95);
    });
}

export default function AvatarCropModal({ image, onClose, onComplete }) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = useCallback(() => {
        setVisible(false);
        setTimeout(() => {
            onClose?.();
        }, 200);
    }, [onClose]);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") handleClose();
        };

        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [handleClose]);

    const compressionConfig = useMemo(
        () => ({
            maxSizeMB: 0.4,
            maxWidthOrHeight: 512,
            useWebWorker: true,
        }),
        []
    );

    const onCropComplete = useCallback((_, croppedPixels) => {
        setCroppedAreaPixels(croppedPixels);
    }, []);

    const handleDone = useCallback(async () => {
        if (!croppedAreaPixels || processing) return;

        try {
            setProcessing(true);

            const croppedBlob = await getCroppedImg(
                image,
                croppedAreaPixels
            );

            const compressed = await imageCompression(
                croppedBlob,
                compressionConfig
            );

            onComplete?.(compressed);
        } catch (err) {
            console.error("Crop failed:", err);
        } finally {
            setProcessing(false);
        }
    }, [croppedAreaPixels, image, onComplete, compressionConfig, processing]);

    const modalRoot = document.getElementById("modal-root");
    if (!modalRoot) return null;

    return createPortal(
        <div
            className={`
                fixed inset-0 z-50 flex items-center justify-center
                transition-opacity duration-200
                ${visible ? "opacity-100" : "opacity-0"}
                bg-black/60 backdrop-blur-md
            `}
        >
            <div
                className={`
                    w-[92%] max-w-md
                    bg-page
                    rounded-3xl
                    shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                    border border-white/10
                    overflow-hidden
                    transform transition-all duration-300
                    ${visible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}
                `}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-borderc">
                    <h3 className="text-sm font-semibold tracking-wide">
                        Adjust Avatar
                    </h3>

                    <button
                        onClick={handleClose}
                        className="p-2 rounded-full hover:bg-white/10 active:scale-90 transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Crop Area */}
                <div className="relative w-full h-80 bg-surface">
                    <Cropper
                        image={image}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        cropShape="round"
                        showGrid={false}
                        zoomWithScroll
                        onCropChange={setCrop}
                        onZoomChange={(z) =>
                            setZoom(Math.min(3, Math.max(1, z)))
                        }
                        onCropComplete={onCropComplete}
                    />

                    {/* Floating Zoom Controls */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col bg-white rounded-xl shadow-md overflow-hidden">
                        <button
                            onClick={() =>
                                setZoom((z) => Math.min(3, z + 0.1))
                            }
                            className="p-3 hover:bg-gray-100 transition"
                        >
                            <Plus size={18} />
                        </button>

                        <div className="h-px bg-gray-200" />

                        <button
                            onClick={() =>
                                setZoom((z) => Math.max(1, z - 0.1))
                            }
                            className="p-3 hover:bg-gray-100 transition"
                        >
                            <Minus size={18} />
                        </button>
                    </div>

                    {processing && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 px-5 py-5">
                    <button
                        onClick={handleClose}
                        className="px-4 py-2 text-sm rounded-xl bg-white/5 hover:bg-white/10 transition active:scale-95"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleDone}
                        disabled={processing}
                        className="px-5 py-2 text-sm rounded-xl bg-primary-500 text-white hover:bg-primary-600 active:scale-95 transition disabled:opacity-50 flex items-center gap-2"
                    >
                        <Check size={16} />
                        Apply
                    </button>
                </div>
            </div>
        </div>,
        modalRoot
    );
}