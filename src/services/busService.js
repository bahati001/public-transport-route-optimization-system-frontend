import api from "../api/api";
export const getAllBuses = () => api.get("/buses/all");
export const getFreeBuses = () => api.get("/buses/free");
export const createBus = (data) => api.post("/buses/save", data);
export const updateBus = (id, data) => api.put(`/buses/update/${id}`, data);
export const deleteBus = (id) => api.delete(`/buses/delete/${id}`);
