import { create } from "zustand";
import api from "../services/api";

const useOrderStore = create((set, get) => ({
  orders: [],
  cart: [], // [{ product, name, price, image, quantity }]
  loading: false,

  // ── Cart ──────────────────────────────────
  addToCart: (product) => {
    const cart = get().cart;
    const idx = cart.findIndex((i) => i.product === product._id);
    if (idx >= 0) {
      const updated = [...cart];
      updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
      set({ cart: updated });
    } else {
      set({
        cart: [
          ...cart,
          {
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ],
      });
    }
  },

  updateQty: (productId, qty) => {
    if (qty <= 0) return get().removeFromCart(productId);
    set({
      cart: get().cart.map((i) =>
        i.product === productId ? { ...i, quantity: qty } : i,
      ),
    });
  },

  removeFromCart: (productId) =>
    set({ cart: get().cart.filter((i) => i.product !== productId) }),
  clearCart: () => set({ cart: [] }),

  cartTotal: () => get().cart.reduce((s, i) => s + i.price * i.quantity, 0),
  cartCount: () => get().cart.reduce((s, i) => s + i.quantity, 0),

  // ── Orders ────────────────────────────────
  fetchOrders: async (params) => {
    set({ loading: true });
    try {
      const { data } = await api.get("/orders", { params });
      set({ orders: data });
    } finally {
      set({ loading: false });
    }
  },

  placeOrder: async (note) => {
    const items = get().cart.map((i) => ({
      product: i.product,
      quantity: i.quantity,
    }));
    const { data } = await api.post("/orders", { items, note });
    set({ orders: [data, ...get().orders] });
    get().clearCart();
    return data;
  },

  updateStatus: async (id, status) => {
    const { data } = await api.patch(`/orders/${id}/status`, { status });
    set({ orders: get().orders.map((o) => (o._id === id ? data : o)) });
  },
}));

export default useOrderStore;
