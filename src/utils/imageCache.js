// utils/imageCache.js

const imageCache = new Set();

export const isImageCached = (src) => {
    return imageCache.has(src);
};

export const markImageCached = (src) => {
    if (src) imageCache.add(src);
};


const loadedImages = new Set();

export const hasLoaded = (src) => loadedImages.has(src);

export const markLoaded = (src) => {
    if (src) loadedImages.add(src);
};