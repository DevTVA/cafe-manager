import { create } from "zustand";
import api from "../services/api";

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,

  // Lưu token + user sau login/register
  setAuth: (token, user) => {
    localStorage.setItem("token", token);
    set({ token, user });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },

  // Gọi khi app khởi động để lấy lại thông tin user
  fetchMe: async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      set({ loading: true });
      const { data } = await api.get("/auth/me");
      set({ user: data });
    } catch {
      localStorage.removeItem("token");
      set({ token: null, user: null });
    } finally {
      set({ loading: false });
    }
  },

  register: async (formData) => {
    const { data } = await api.post("/auth/register", formData);
    localStorage.setItem("token", data.token);
    set({ token: data.token, user: data.user });
    return data.user;
  },

  login: async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    set({ token: data.token, user: data.user });
    return data.user;
  },
}));

export default useAuthStore;
