import { useEffect, useState } from "react";
import useProductStore from "../../store/useProductStore";
import useOrderStore from "../../store/useOrderStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, X, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../services/api";

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-700",
  preparing: "bg-blue-100 text-blue-700",
  ready: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-500",
};
const STATUS_LABEL = {
  pending: "Chờ",
  preparing: "Đang pha",
  ready: "Sẵn sàng",
  completed: "Xong",
  cancelled: "Huỷ",
};
const NEXT_STATUS = {
  pending: "preparing",
  preparing: "ready",
  ready: "completed",
};

export default function POSPage() {
  const { products, fetchProducts } = useProductStore();
  const { cart, addToCart, updateQty, removeFromCart, clearCart, cartTotal } =
    useOrderStore();
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("pos"); // "pos" | "orders"

  useEffect(() => {
    fetchProducts({ available: "true" });
    loadOrders();
  }, []);

  const loadOrders = () =>
    api
      .get("/orders", { params: { status: "pending" } })
      .then((r) => setOrders(r.data))
      .catch(() => {});

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handlePlace = async () => {
    if (!cart.length) return toast.error("Chưa chọn sản phẩm");
    setBusy(true);
    try {
      const items = cart.map((i) => ({
        product: i.product,
        quantity: i.quantity,
      }));
      const { data } = await api.post("/orders", {
        items,
        note,
        type: "instore",
      });
      setOrders((prev) => [data, ...prev]);
      clearCart();
      setNote("");
      toast.success("Tạo đơn thành công!");
      setTab("orders");
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi");
    } finally {
      setBusy(false);
    }
  };

  const handleNext = async (order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    try {
      const { data } = await api.patch(`/orders/${order._id}/status`, {
        status: next,
      });
      setOrders((prev) => prev.map((o) => (o._id === data._id ? data : o)));
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* LEFT – Product picker */}
      <div className="flex-1 flex flex-col p-4 gap-3 overflow-hidden">
        <div className="flex gap-2 items-center">
          <Input
            placeholder="Tìm sản phẩm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 overflow-y-auto">
          {filtered.map((p) => (
            <button
              key={p._id}
              onClick={() => addToCart(p)}
              className="bg-white rounded-xl p-3 text-left shadow-sm hover:shadow-md hover:ring-2 hover:ring-cafe-400 transition"
            >
              <img
                src={p.image || "/placeholder-coffee.jpg"}
                alt={p.name}
                className="w-full h-28 object-cover rounded-lg mb-2"
              />
              <p className="font-semibold text-sm line-clamp-1">{p.name}</p>
              <p className="text-cafe-600 font-bold text-sm">
                {p.price.toLocaleString("vi-VN")}đ
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT – Panel */}
      <div className="w-80 bg-white shadow-lg flex flex-col">
        {/* Tabs */}
        <div className="flex border-b">
          {[
            ["pos", "🧾 Tạo đơn"],
            ["orders", "📋 Đơn hàng"],
          ].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setTab(v)}
              className={`flex-1 py-3 text-sm font-medium transition ${tab === v ? "border-b-2 border-cafe-600 text-cafe-700" : "text-gray-500"}`}
            >
              {l}
            </button>
          ))}
        </div>

        {tab === "pos" ? (
          <>
            {/* Cart items */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {cart.length === 0 ? (
                <p className="text-center text-gray-400 py-12 text-sm">
                  Chọn sản phẩm từ menu
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product}
                    className="flex items-center gap-2 bg-gray-50 rounded-lg p-2"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-cafe-600">
                        {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          updateQty(item.product, item.quantity - 1)
                        }
                        className="w-6 h-6 rounded border flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQty(item.product, item.quantity + 1)
                        }
                        className="w-6 h-6 rounded border flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product)}
                      className="text-red-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            {/* Footer */}
            <div className="p-3 border-t space-y-2">
              <Input
                placeholder="Ghi chú..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <div className="flex justify-between font-bold">
                <span>Tổng</span>
                <span className="text-cafe-700">
                  {cartTotal().toLocaleString("vi-VN")}đ
                </span>
              </div>
              <Button
                className="w-full bg-cafe-600 hover:bg-cafe-700"
                onClick={handlePlace}
                disabled={busy}
              >
                {busy ? "Đang tạo..." : "Tạo đơn hàng"}
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <button
              onClick={loadOrders}
              className="text-xs text-cafe-600 hover:underline w-full text-right"
            >
              🔄 Làm mới
            </button>
            {orders.length === 0 ? (
              <p className="text-center text-gray-400 py-12 text-sm">
                Không có đơn hàng
              </p>
            ) : (
              orders
                .filter(
                  (o) => o.status !== "completed" && o.status !== "cancelled",
                )
                .map((order) => (
                  <div
                    key={order._id}
                    className="bg-gray-50 rounded-xl p-3 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        #{order._id.slice(-6).toUpperCase()}
                      </span>
                      <Badge className={STATUS_COLORS[order.status]}>
                        {STATUS_LABEL[order.status]}
                      </Badge>
                    </div>
                    <ul className="text-xs text-gray-700 space-y-0.5">
                      {order.items.map((it, i) => (
                        <li key={i}>
                          {it.quantity}x {it.name}
                        </li>
                      ))}
                    </ul>
                    {order.note && (
                      <p className="text-xs text-gray-400 italic">
                        "{order.note}"
                      </p>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-cafe-700">
                        {order.totalAmount.toLocaleString("vi-VN")}đ
                      </span>
                      {NEXT_STATUS[order.status] && (
                        <Button
                          size="sm"
                          className="bg-cafe-600 hover:bg-cafe-700 h-7 text-xs"
                          onClick={() => handleNext(order)}
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {STATUS_LABEL[NEXT_STATUS[order.status]]}
                        </Button>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
