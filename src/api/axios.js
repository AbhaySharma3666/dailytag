import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://your-base-url.com/api/v1';


const api = axios.create({
    baseURL: API_BASE,
    timeout: 30000,
});


// Attach firebase token (if present) to every request
api.interceptors.request.use((config) => {
    try {
        const token = localStorage.getItem('firebaseToken');
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch (e) {
        // ignore
    }

    // For FormData we don't override content-type
    if (!(config.data instanceof FormData)) {
        config.headers = config.headers || {};
        config.headers['Content-Type'] = config.headers['Content-Type'] || 'application/json';
    }

    return config;
});


api.interceptors.response.use(
    (res) => res,
    (err) => Promise.reject(err.response?.data || err)
);


export default api;