import { useEffect, useState } from "react";
import useProductStore from "../../store/useProductStore";
import ProductFormDialog from "../../components/admin/ProductFormDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORY_LABEL = {
  coffee: "Cà phê",
  tea: "Trà",
  smoothie: "Sinh tố",
  food: "Đồ ăn",
  other: "Khác",
};

export default function ProductsPage() {
  const { products, loading, fetchProducts, removeProduct, toggleProduct } =
    useProductStore();
  const [search, setSearch] = useState("");
  const [editTarget, setEditTarget] = useState(null); // product đang edit
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = async (id) => {
    try {
      await removeProduct(id);
      toast.success("Đã xóa sản phẩm");
    } catch {
      toast.error("Xóa thất bại");
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleProduct(id);
    } catch {
      toast.error("Cập nhật thất bại");
    }
  };

  const openCreate = () => {
    setEditTarget(null);
    setDialogOpen(true);
  };
  const openEdit = (p) => {
    setEditTarget(p);
    setDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-cafe-700">Quản lý Menu</h1>
        <Button onClick={openCreate} className="bg-cafe-600 hover:bg-cafe-700">
          <Plus className="w-4 h-4 mr-2" /> Thêm sản phẩm
        </Button>
      </div>

      {/* Search */}
      <Input
        placeholder="Tìm tên sản phẩm..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      {/* Table */}
      <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Ảnh</TableHead>
              <TableHead>Tên sản phẩm</TableHead>
              <TableHead>Danh mục</TableHead>
              <TableHead>Giá</TableHead>
              <TableHead>Đánh giá</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-gray-400"
                >
                  Đang tải...
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-gray-400"
                >
                  Không có sản phẩm nào
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((p) => (
                <TableRow key={p._id}>
                  <TableCell>
                    <img
                      src={p.image || "/placeholder-coffee.jpg"}
                      alt={p.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {CATEGORY_LABEL[p.category]}
                    </Badge>
                  </TableCell>
                  <TableCell>{p.price.toLocaleString("vi-VN")}đ</TableCell>
                  <TableCell>
                    ⭐ {p.avgRating} ({p.reviewCount})
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        p.isAvailable
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }
                    >
                      {p.isAvailable ? "Đang bán" : "Hết hàng"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      {/* Toggle available */}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleToggle(p._id)}
                      >
                        {p.isAvailable ? (
                          <ToggleRight className="w-5 h-5 text-green-600" />
                        ) : (
                          <ToggleLeft className="w-5 h-5 text-gray-400" />
                        )}
                      </Button>
                      {/* Edit */}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => openEdit(p)}
                      >
                        <Pencil className="w-4 h-4 text-blue-600" />
                      </Button>
                      {/* Delete */}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="icon" variant="ghost">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Xóa "{p.name}"?</AlertDialogTitle>
                          </AlertDialogHeader>
                          <p className="text-sm text-gray-500">
                            Hành động này không thể hoàn tác.
                          </p>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Hủy</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-red-600 hover:bg-red-700"
                              onClick={() => handleDelete(p._id)}
                            >
                              Xóa
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Form Dialog */}
      <ProductFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        product={editTarget}
      />
    </div>
  );
}
