import api from '../axios';

// Send optional profile info in body. Axios will include firebaseToken header automatically.
export async function authWithFirebase(body = {}) {
    try {
        const response = await api.post('/auth/firebase', body);
        return response.data;
    } catch (error) {
        console.error('Error in authWithFirebase:', error);
        throw error; // Propagate the error
    }
}
