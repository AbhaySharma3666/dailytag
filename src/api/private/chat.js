// api/private/chat.js
import api from "../axios";

export const getContacts = async () => {
    const { data } = await api.get("/messages/chat-contacts");
    return data?.data?.contacts || [];
};

export const getMessages = async (taskId) => {
    const { data } = await api.get(`/messages/${taskId}/${taskId}`);
    return data?.data?.messages || [];
};

export const sendMessageApi = async (payload) => {
    const { data } = await api.post("/messages", payload);
    return data?.data;
};

export const markMessageRead = async (messageId) => {
    await api.patch(`/messages/mark-read/${messageId}`);
};

export const uploadFilesApi = async (files) => {
    const formData = new FormData();

    files.forEach(file => {
        formData.append("files", file); // 🔥 key must match backend
    });

    const { data } = await api.post("/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return data?.data || data; // depends on your backend response
};