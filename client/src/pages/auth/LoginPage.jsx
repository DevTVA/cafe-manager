import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";

export default function LoginPage() {
  const { login } = useAuthStore();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Chào mừng, ${user.name}!`);
      if (user.role === "admin") nav("/admin");
      else if (user.role === "staff") nav("/staff");
      else nav("/menu");
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng nhập thất bại");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cafe-50">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <div className="text-center">
          <div className="text-4xl mb-2">☕</div>
          <h1 className="text-2xl font-bold text-cafe-800">Cafe Manager</h1>
          <p className="text-gray-500 text-sm mt-1">Đăng nhập để tiếp tục</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="admin@cafe.com"
              value={form.email}
              onChange={set("email")}
              required
            />
          </div>
          <div className="space-y-1">
            <Label>Mật khẩu</Label>
            <Input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={set("password")}
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-cafe-600 hover:bg-cafe-700 h-11"
            disabled={busy}
          >
            {busy ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </form>
        <p className="text-center text-sm text-gray-500">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="text-cafe-600 font-medium hover:underline"
          >
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
}
