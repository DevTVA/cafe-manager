import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";
import { LayoutDashboard, Coffee, ClipboardList, LogOut } from "lucide-react";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Sản phẩm", icon: Coffee },
  { to: "/admin/orders", label: "Đơn hàng", icon: ClipboardList },
];

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside
        className="w-56 flex flex-col shadow-xl"
        style={{ backgroundColor: "#3d1a00" }}
      >
        <div
          className="px-5 py-6"
          style={{ borderBottom: "1px solid #57290b" }}
        >
          <p className="text-xl font-extrabold text-white">☕ Cafe</p>
          <p className="text-xs mt-0.5" style={{ color: "#f5a623" }}>
            {user?.name} · Admin
          </p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition
                ${
                  isActive
                    ? "text-amber-900"
                    : "hover:bg-white/10 text-yellow-200"
                }`
              }
              style={({ isActive }) =>
                isActive ? { backgroundColor: "#f5a623" } : {}
              }
            >
              <Icon className="w-4 h-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-5 py-4 text-sm transition hover:bg-white/10"
          style={{ color: "#fcd34d", borderTop: "1px solid #57290b" }}
        >
          <LogOut className="w-4 h-4" /> Đăng xuất
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
