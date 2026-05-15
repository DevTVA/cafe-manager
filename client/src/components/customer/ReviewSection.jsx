import { useEffect, useState } from "react";
import api from "../../services/api";
import useAuthStore from "../../store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import toast from "react-hot-toast";

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-6 h-6 cursor-pointer transition ${s <= (hover || value) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          onClick={() => onChange?.(s)}
          onMouseEnter={() => onChange && setHover(s)}
          onMouseLeave={() => onChange && setHover(0)}
        />
      ))}
    </div>
  );
}

export default function ReviewSection({ productId, orderId }) {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get(`/reviews/product/${productId}`)
      .then((r) => setReviews(r.data))
      .catch(() => {});
  }, [productId]);

  const handleSubmit = async () => {
    if (!orderId)
      return toast.error("Cần có đơn hàng đã hoàn thành để đánh giá");
    setBusy(true);
    try {
      const { data } = await api.post("/reviews", {
        product: productId,
        order: orderId,
        rating,
        comment,
      });
      setReviews((prev) => [data, ...prev]);
      setComment("");
      toast.success("Cảm ơn đánh giá của bạn! ⭐");
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Đánh giá ({reviews.length})</h3>

      {/* Form */}
      {user?.role === "customer" && orderId && (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <p className="text-sm font-medium">Viết đánh giá của bạn</p>
          <StarRating value={rating} onChange={setRating} />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Nhận xét về sản phẩm..."
            className="w-full border rounded-lg p-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
          <Button
            onClick={handleSubmit}
            disabled={busy}
            className="bg-cafe-600 hover:bg-cafe-700"
          >
            {busy ? "Đang gửi..." : "Gửi đánh giá"}
          </Button>
        </div>
      )}

      {/* List */}
      {reviews.length === 0 ? (
        <p className="text-gray-400 text-sm">Chưa có đánh giá nào.</p>
      ) : (
        reviews.map((r) => (
          <div key={r._id} className="border rounded-xl p-4 space-y-1 bg-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cafe-200 flex items-center justify-center text-cafe-700 font-bold text-sm">
                {r.customer.name[0].toUpperCase()}
              </div>
              <span className="font-medium text-sm">{r.customer.name}</span>
              <StarRating value={r.rating} />
              <span className="text-xs text-gray-400 ml-auto">
                {new Date(r.createdAt).toLocaleDateString("vi-VN")}
              </span>
            </div>
            {r.comment && (
              <p className="text-sm text-gray-600 pl-10">{r.comment}</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
