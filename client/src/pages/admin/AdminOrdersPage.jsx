import { useEffect, useState } from "react";
import useOrderStore from "../../store/useOrderStore";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-700",
  preparing: "bg-blue-100 text-blue-700",
  ready: "bg-indigo-100 text-indigo-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-500",
};
const STATUS_LABEL = {
  pending: "Chờ xử lý",
  preparing: "Đang pha",
  ready: "Sẵn sàng",
  completed: "Hoàn thành",
  cancelled: "Đã huỷ",
};
const NEXT_STATUS = {
  pending: "preparing",
  preparing: "ready",
  ready: "completed",
};

export default function AdminOrdersPage() {
  const { orders, loading, fetchOrders, updateStatus } = useOrderStore();
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchOrders(statusFilter !== "all" ? { status: statusFilter } : {});
  }, [statusFilter]);

  const handleNext = async (order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    try {
      await updateStatus(order._id, next);
      toast.success(`Cập nhật → ${STATUS_LABEL[next]}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-cafe-800">📋 Đơn hàng</h1>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            {Object.entries(STATUS_LABEL).map(([v, l]) => (
              <SelectItem key={v} value={v}>
                {l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Mã đơn</TableHead>
              <TableHead>Khách hàng</TableHead>
              <TableHead>Sản phẩm</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead>Tổng</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Thời gian</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-10 text-gray-400"
                >
                  Đang tải...
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-10 text-gray-400"
                >
                  Không có đơn hàng
                </TableCell>
              </TableRow>
            ) : (
              orders.map((o) => (
                <TableRow key={o._id}>
                  <TableCell className="font-mono text-xs text-gray-500">
                    #{o._id.slice(-6).toUpperCase()}
                  </TableCell>
                  <TableCell>
                    <p className="font-medium text-sm">{o.customer?.name}</p>
                    <p className="text-xs text-gray-400">{o.customer?.phone}</p>
                  </TableCell>
                  <TableCell>
                    <ul className="text-xs text-gray-700 space-y-0.5">
                      {o.items.map((it, i) => (
                        <li key={i}>
                          {it.quantity}× {it.name}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {o.type === "online" ? "Online" : "Tại quán"}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-cafe-700">
                    {o.totalAmount.toLocaleString("vi-VN")}đ
                  </TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[o.status]}>
                      {STATUS_LABEL[o.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-gray-400">
                    {new Date(o.createdAt).toLocaleString("vi-VN")}
                  </TableCell>
                  <TableCell className="text-right">
                    {NEXT_STATUS[o.status] && (
                      <Button
                        size="sm"
                        className="bg-cafe-600 hover:bg-cafe-700 h-7 text-xs"
                        onClick={() => handleNext(o)}
                      >
                        → {STATUS_LABEL[NEXT_STATUS[o.status]]}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
