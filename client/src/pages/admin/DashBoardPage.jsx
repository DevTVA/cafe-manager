import { useEffect, useState } from "react";
import api from "../../services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, ShoppingBag, Users, Clock } from "lucide-react";

const fmt = (n) =>
  n >= 1_000_000
    ? (n / 1_000_000).toFixed(1) + "M"
    : n >= 1_000
      ? (n / 1_000).toFixed(0) + "K"
      : n;

export default function DashboardPage() {
  const [overview, setOverview] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [topProds, setTopProds] = useState([]);
  const [period, setPeriod] = useState("7");

  useEffect(() => {
    api
      .get("/stats/overview")
      .then((r) => setOverview(r.data))
      .catch(() => {});
    api
      .get("/stats/top-products")
      .then((r) => setTopProds(r.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    api
      .get("/stats/revenue", { params: { period } })
      .then((r) => setRevenue(r.data))
      .catch(() => {});
  }, [period]);

  const CARDS = overview
    ? [
        {
          label: "Doanh thu",
          value: fmt(overview.totalRevenue) + "đ",
          icon: TrendingUp,
          color: "text-green-600",
          bg: "bg-green-50",
        },
        {
          label: "Đơn hoàn thành",
          value: overview.totalOrders,
          icon: ShoppingBag,
          color: "text-blue-600",
          bg: "bg-blue-50",
        },
        {
          label: "Khách hàng",
          value: overview.totalCustomers,
          icon: Users,
          color: "text-purple-600",
          bg: "bg-purple-50",
        },
        {
          label: "Đang xử lý",
          value: overview.pendingOrders,
          icon: Clock,
          color: "text-orange-600",
          bg: "bg-orange-50",
        },
      ]
    : [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-cafe-800">📊 Tổng quan</h1>

      {/* Overview cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CARDS.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`${bg} ${color} p-3 rounded-xl`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Doanh thu theo ngày</CardTitle>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 ngày</SelectItem>
              <SelectItem value="30">30 ngày</SelectItem>
              <SelectItem value="365">365 ngày</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenue}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c96e1e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#c96e1e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => v.slice(5)}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => fmt(v) + "đ"}
              />
              <Tooltip
                formatter={(v) => v.toLocaleString("vi-VN") + "đ"}
                labelFormatter={(l) => "Ngày " + l}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#c96e1e"
                fill="url(#rev)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top products */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top sản phẩm bán chạy</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topProds} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11 }}
                width={120}
              />
              <Tooltip formatter={(v) => v + " ly"} />
              <Bar dataKey="quantity" fill="#c96e1e" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
