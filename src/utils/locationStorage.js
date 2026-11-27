// src/utils/locationStorage.js

const KEY = "app_location";

export function getStoredLocation() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredLocation(location) {
  localStorage.setItem(KEY, JSON.stringify(location));
}

export function clearStoredLocation() {
  localStorage.removeItem(KEY);
}
