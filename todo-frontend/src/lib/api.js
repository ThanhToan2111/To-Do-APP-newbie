import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + "/api",
  // withCredentials: false, // bật nếu cần cookie
});

// Helpers
export const TodoAPI = {
  list: () => api.get("/todos").then((r) => r.data),
  create: (text) => api.post("/todos", { text }).then((r) => r.data),
  toggle: (id) => api.put(`/todos/${id}`).then((r) => r.data),
  remove: (id) => api.delete(`/todos/${id}`).then((r) => r.data),
};
