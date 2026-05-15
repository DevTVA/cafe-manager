import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useOrderStore from "../../store/useOrderStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

export default function CartDrawer({ open, onClose }) {
  const { cart, updateQty, removeFromCart, cartTotal, placeOrder } =
    useOrderStore();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const handleOrder = async () => {
    if (!cart.length) return toast.error("Giỏ hàng trống");
    setBusy(true);
    try {
      const order = await placeOrder(note);
      toast.success("Đặt hàng thành công! 🎉");
      onClose();
      nav(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Đặt hàng thất bại");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/40 z-20" onClick={onClose} />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-30 shadow-2xl
        flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">🛒 Giỏ hàng</h2>
          <Button size="icon" variant="ghost" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 py-16">
              <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>Giỏ hàng trống</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product}
                className="flex gap-3 items-center bg-gray-50 rounded-xl p-3"
              >
                <img
                  src={item.image || "/placeholder-coffee.jpg"}
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm line-clamp-1">
                    {item.name}
                  </p>
                  <p className="text-cafe-600 text-sm font-semibold">
                    {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="outline"
                    className="w-7 h-7"
                    onClick={() => updateQty(item.product, item.quantity - 1)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-6 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="w-7 h-7"
                    onClick={() => updateQty(item.product, item.quantity + 1)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-red-400"
                  onClick={() => removeFromCart(item.product)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t space-y-3">
            <Input
              placeholder="Ghi chú (không đường, ít đá...)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="flex justify-between font-semibold text-lg">
              <span>Tổng cộng</span>
              <span className="text-cafe-700">
                {cartTotal().toLocaleString("vi-VN")}đ
              </span>
            </div>
            <Button
              className="w-full bg-cafe-600 hover:bg-cafe-700 h-11"
              onClick={handleOrder}
              disabled={busy}
            >
              {busy ? "Đang đặt..." : "Đặt hàng"}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
