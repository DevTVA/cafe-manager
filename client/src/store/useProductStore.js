import { create } from "zustand";
import { productService } from "../services/productService";

const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async (params) => {
    set({ loading: true, error: null });
    try {
      const data = await productService.getAll(params);
      set({ products: data });
    } catch (err) {
      set({ error: err.response?.data?.message || "Lỗi tải sản phẩm" });
    } finally {
      set({ loading: false });
    }
  },

  addProduct: async (data) => {
    const p = await productService.create(data);
    set({ products: [p, ...get().products] });
    return p;
  },

  editProduct: async (id, data) => {
    const p = await productService.update(id, data);
    set({ products: get().products.map((x) => (x._id === id ? p : x)) });
    return p;
  },

  removeProduct: async (id) => {
    await productService.remove(id);
    set({ products: get().products.filter((x) => x._id !== id) });
  },

  toggleProduct: async (id) => {
    const p = await productService.toggle(id);
    set({ products: get().products.map((x) => (x._id === id ? p : x)) });
  },
}));

export default useProductStore;
