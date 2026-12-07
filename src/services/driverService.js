import api from "../api/api";
export const getAllDrivers = () => api.get("/drivers/all");
export const getDriverById = (id) => api.get(`/drivers/${id}`);
export const createDriver = (data) => api.post("/drivers/save", data);
export const updateDriver = (id, data) => api.put(`/drivers/update/${id}`, data);
export const deleteDriver = (id) => api.delete(`/drivers/delete/${id}`);
export const giveRouteToDriver = (driverId, routeId) =>
  api.put(`/drivers/${driverId}/routes/${routeId}`);
export const changeDriverBus = (driverId, busNumber) =>
  api.patch(`/drivers/${driverId}/bus`, null, { params: { busNumber } });
