import api from "../api/api";
export const getAllTrips = () => api.get("/trips/all");
export const getTripsByStatus = (status) => api.get("/trips/by-status", { params: { status } });
export const getTripById = (id) => api.get(`/trips/${id}`);
export const createTrip = (data) => api.post("/trips/save", data);
export const updateTripStatus = (id, status) =>
  api.patch(`/trips/${id}/status`, null, { params: { status } });
export const deleteTrip = (id) => api.delete(`/trips/delete/${id}`);
export const getTripsBetween = (start, end) =>
  api.get("/trips/between", { params: { start, end } });
