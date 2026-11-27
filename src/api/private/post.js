import api from '../axios';

/**
 * Upload media files
 */
export async function uploadMedia(files = []) {
  if (!files.length) return [];

  const fd = new FormData();
  files.forEach((f) => fd.append('files', f));

  try {
    const res = await api.post('/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data || [];
  } catch (err) {
    throw err?.response?.data || err;
  }
}

/**
 * Create task
 * Expects resolved location fields at root level
 */
export async function createTask(body) {
  try {
    const res = await api.post('/tasks', body);
    return res.data;
  } catch (err) {
    throw err?.response?.data || err;
  }
}
