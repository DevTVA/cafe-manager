import { useEffect, useState } from "react";
import useProductStore from "../../store/useProductStore";
import useOrderStore from "../../store/useOrderStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Star, Plus } from "lucide-react";
import CartDrawer from "../../components/customer/CartDrawer";
import toast from "react-hot-toast";

const CATS = [
  ["all", "Tất cả"],
  ["coffee", "Cà phê"],
  ["tea", "Trà"],
  ["smoothie", "Sinh tố"],
  ["food", "Đồ ăn"],
  ["other", "Khác"],
];

export default function MenuPage() {
  const { products, fetchProducts, loading } = useProductStore();
  const { addToCart, cartCount } = useOrderStore();
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetchProducts({ available: "true" });
  }, []);

  const filtered = products.filter(
    (p) =>
      (cat === "all" || p.category === cat) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAdd = (p) => {
    addToCart(p);
    toast.success(`Đã thêm ${p.name}`);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fdf6e3" }}>
      {/* Header – vàng đậm như ảnh */}
      <div
        className="sticky top-0 z-10 shadow-md"
        style={{ backgroundColor: "#f5a623" }}
      >
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1
              className="text-2xl font-extrabold tracking-wide"
              style={{ color: "#3d1a00" }}
            >
              ☕ COFFEE MENU
            </h1>
            <p className="text-xs" style={{ color: "#7a3d10" }}>
              Chọn món yêu thích của bạn
            </p>
          </div>
          <button
            className="relative p-2 rounded-full bg-white/30 hover:bg-white/50 transition"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="w-6 h-6" style={{ color: "#3d1a00" }} />
            {cartCount() > 0 && (
              <span
                className="absolute -top-1 -right-1 text-white text-xs rounded-full w-5 h-5
                flex items-center justify-center font-bold"
                style={{ backgroundColor: "#3d1a00" }}
              >
                {cartCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Wave divider */}
      <div style={{ backgroundColor: "#f5a623", lineHeight: 0 }}>
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          style={{ display: "block", height: 40 }}
        >
          <path
            d="M0,30 C300,60 900,0 1200,30 L1200,60 L0,60 Z"
            fill="#fdf6e3"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-8 space-y-5">
        {/* Search */}
        <input
          placeholder="🔍 Tìm tên đồ uống..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-2 rounded-full px-4 py-2 text-sm outline-none focus:border-yellow-400 bg-white"
          style={{ borderColor: "#fcd34d" }}
        />

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATS.map(([v, l]) => (
            <button
              key={v}
              onClick={() => setCat(v)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition border-2"
              style={
                cat === v
                  ? {
                      backgroundColor: "#f5a623",
                      color: "#3d1a00",
                      borderColor: "#f5a623",
                    }
                  : {
                      backgroundColor: "white",
                      color: "#92400e",
                      borderColor: "#fcd34d",
                    }
              }
            >
              {l}
            </button>
          ))}
        </div>

        {/* Product grid */}
        {loading ? (
          <p className="text-center py-12" style={{ color: "#92400e" }}>
            Đang tải menu...
          </p>
        ) : filtered.length === 0 ? (
          <p className="text-center py-12 text-gray-400">
            Không tìm thấy sản phẩm
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {filtered.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border"
                style={{ borderColor: "#fde68a" }}
              >
                <div className="relative">
                  <img
                    src={
                      p.image ||
                      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400"
                    }
                    alt={p.name}
                    className="w-full h-36 object-cover"
                  />
                  {/* Category badge */}
                  <span
                    className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
                  >
                    {p.category === "coffee"
                      ? "Coffee"
                      : p.category === "tea"
                        ? "Trà"
                        : p.category === "smoothie"
                          ? "Smoothie"
                          : p.category === "food"
                            ? "Đồ ăn"
                            : "Khác"}
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <p
                    className="font-bold text-sm line-clamp-1"
                    style={{ color: "#3d1a00" }}
                  >
                    {p.name}
                  </p>
                  <p className="text-xs text-gray-500 line-clamp-1">
                    {p.description}
                  </p>
                  <div
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "#f5a623" }}
                  >
                    <Star className="w-3 h-3 fill-yellow-400" />
                    <span className="text-gray-500">
                      {p.avgRating > 0
                        ? `${p.avgRating} (${p.reviewCount})`
                        : "Chưa có đánh giá"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className="font-extrabold text-base"
                      style={{ color: "#92400e" }}
                    >
                      {p.price.toLocaleString("vi-VN")}đ
                    </span>
                    <button
                      onClick={() => handleAdd(p)}
                      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shadow-md hover:scale-110 transition-transform"
                      style={{ backgroundColor: "#f5a623" }}
                    >
                      <Plus className="w-4 h-4" style={{ color: "#3d1a00" }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
