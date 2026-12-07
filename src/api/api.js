import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" }
});

export function readError(error) {
  if (error.response) {
    const body = error.response.data;
    const message = typeof body === "string" ? body : body?.message || JSON.stringify(body);
    return `${error.response.status}: ${message}`;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

export function readMessage(response, fallback = "Request completed successfully") {
  const body = response?.data;
  if (typeof body === "string" && body.trim()) return body;
  if (body?.message) return body.message;
  return fallback;
}

export default api;
