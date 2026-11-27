// src/api/tasks.js
import api from "./axios";

export async function fetchPublicTasks({
    page = 1,
    limit = 10,
    search = "",
    radius = null,
    lat = null,
    long = null,
}) {
    const params = {
        page,
        limit,
        status: "OPEN",
    };

    if (search) params.search = search;

    // 📍 GEO FILTER
    if (
        typeof radius === "number" &&
        typeof lat === "number" &&
        typeof long === "number"
    ) {
        params.radius = radius;
        params.lat = lat;
        params.long = long;
    }

    const response = await api.get("/tasks", { params });
    return response.data;
}
