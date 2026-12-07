import api from "../api/api";
export const getAllRoutes = () => api.get("/routes/all");
export const createRoute = (data) => api.post("/routes/save", data);
export const updateRoute = (id, data) => api.put(`/routes/update/${id}`, data);
export const deleteRoute = (id) => api.delete(`/routes/delete/${id}`);
