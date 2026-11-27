import api from '../axios';

const USERS_BASE = "/users";

export async function updateProfile(body, onProgress) {
    try {
        const res = await api.patch(USERS_BASE, body, {
            onUploadProgress: (event) => {
                if (!onProgress || !event.total) return;

                const percent = Math.round(
                    (event.loaded * 100) / event.total
                );

                onProgress(percent);
            },
        });

        return res.data?.data || res.data;
    } catch (err) {
        throw err?.response?.data || err;
    }
}

export async function fetchMe() {
    const res = await api.get('/users/me');
    return res.data?.data;
}

