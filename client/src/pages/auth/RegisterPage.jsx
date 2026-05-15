import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register } = useAuthStore();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm)
      return toast.error("Mật khẩu xác nhận không khớp");
    setBusy(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      toast.success("Đăng ký thành công!");
      nav("/menu");
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng ký thất bại");
    } finally {
      setBusy(false);
    }
  };

  const fields = [
    ["name", "Họ tên", "Nguyen Van A", "text"],
    ["email", "Email", "you@email.com", "email"],
    ["phone", "Số điện thoại", "0901234567", "tel"],
    ["password", "Mật khẩu", "••••••••", "password"],
    ["confirm", "Xác nhận mật khẩu", "••••••••", "password"],
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center py-10"
      style={{ backgroundColor: "#fffbeb" }}
    >
      <div
        className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-5 border-2"
        style={{ borderColor: "#fde68a" }}
      >
        <div className="text-center">
          <div className="text-5xl mb-3">☕</div>
          <h1 className="text-2xl font-extrabold" style={{ color: "#3d1a00" }}>
            Tạo tài khoản
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Tham gia để đặt hàng dễ dàng hơn
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          {fields.map(([k, l, p, t]) => (
            <div key={k} className="space-y-1">
              <label
                className="text-sm font-semibold"
                style={{ color: "#3d1a00" }}
              >
                {l}
              </label>
              <input
                type={t}
                placeholder={p}
                value={form[k]}
                onChange={set(k)}
                required
                className="w-full border-2 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-yellow-400 transition"
                style={{ borderColor: "#fde68a" }}
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={busy}
            className="w-full font-bold py-3 rounded-xl shadow transition hover:opacity-90 disabled:opacity-60 mt-2"
            style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
          >
            {busy ? "Đang tạo..." : "Đăng ký"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500">
          Đã có tài khoản?{" "}
          <Link
            to="/login"
            className="font-bold hover:underline"
            style={{ color: "#f5a623" }}
          >
            Đăng nhập
          </Link>
        </p>
        <Link
          to="/"
          className="block text-center text-xs text-gray-400 hover:text-yellow-600 transition"
        >
          ← Về trang chủ
        </Link>
      </div>
    </div>
  );
}
