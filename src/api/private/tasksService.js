import api from '../axios';

const TASKS_BASE = '/tasks';

/**
 * Fetch tasks with optional filters
 * @param {Object} params
 * @param {string} params.search
 * @param {number} params.page
 * @param {number} params.limit
 * @param {number} params.lat
 * @param {number} params.long
 * @param {number} params.radius (km)
 */

export async function fetchTasks(params = {}) {
    const res = await api.get(TASKS_BASE, { params });
    return res.data?.data || {
        tasks: [],
        page: 1,
        limit: 20,
        hasMore: false,
    };
}


export async function fetchTaskById(taskId) {
    const res = await api.get(`${TASKS_BASE}/${taskId}`);
    return res.data?.data || null;
}

// Status Actions
export async function acceptTask(taskId) {
    const res = await api.put(`${TASKS_BASE}/${taskId}/accept`);
    return res.data;
}

export async function inProgressTask(taskId) {
    const res = await api.put(`${TASKS_BASE}/${taskId}/in-progress`);
    return res.data;
}

export async function completeTask(taskId) {
    const res = await api.put(`${TASKS_BASE}/${taskId}/complete`);
    return res.data;
}

export async function cancelTask(taskId) {
    const res = await api.put(`${TASKS_BASE}/${taskId}/cancel`);
    return res.data;
}

export async function disputeTask(taskId) {
    const res = await api.put(`${TASKS_BASE}/${taskId}/dispute`);
    return res.data;
}

export async function deleteTask(taskId) {
    const res = await api.delete(`${TASKS_BASE}/${taskId}`);
    return res.data;
}
