import api from "../api/api";
export const getAllFareReceipts = () => api.get("/fare-receipts/all");
export const getFareReceiptsByPassenger = (cardNumber) =>
  api.get(`/fare-receipts/passenger/${encodeURIComponent(cardNumber)}`);
export const createFareReceipt = (tripId, data) =>
  api.post("/fare-receipts/save", data, { params: { tripId } });
export const deleteFareReceipt = (id) => api.delete(`/fare-receipts/delete/${id}`);
