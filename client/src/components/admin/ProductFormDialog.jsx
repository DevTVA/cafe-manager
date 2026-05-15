import { useEffect, useState } from "react";
import useProductStore from "../../store/useProductStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import toast from "react-hot-toast";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "coffee",
  image: "",
  isAvailable: true,
};

export default function ProductFormDialog({ open, onClose, product }) {
  const { addProduct, editProduct } = useProductStore();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const isEdit = !!product;

  useEffect(() => {
    setForm(product ? { ...product, price: product.price.toString() } : EMPTY);
  }, [product, open]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.price)
      return toast.error("Vui lòng điền tên và giá");
    setBusy(true);
    try {
      const payload = { ...form, price: Number(form.price) };
      if (isEdit) await editProduct(product._id, payload);
      else await addProduct(payload);
      toast.success(isEdit ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Lỗi");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1">
            <Label>Tên sản phẩm *</Label>
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="VD: Cà phê sữa đá"
            />
          </div>
          <div className="space-y-1">
            <Label>Mô tả</Label>
            <Input
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Mô tả ngắn..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Giá (VNĐ) *</Label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="35000"
              />
            </div>
            <div className="space-y-1">
              <Label>Danh mục</Label>
              <Select
                value={form.category}
                onValueChange={(v) => set("category", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[
                    ["coffee", "Cà phê"],
                    ["tea", "Trà"],
                    ["smoothie", "Sinh tố"],
                    ["food", "Đồ ăn"],
                    ["other", "Khác"],
                  ].map(([v, l]) => (
                    <SelectItem key={v} value={v}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1">
            <Label>URL ảnh</Label>
            <Input
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
              placeholder="https://..."
            />
            {form.image && (
              <img
                src={form.image}
                alt="preview"
                className="h-24 rounded-lg object-cover mt-1"
              />
            )}
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={busy}
            className="bg-cafe-600 hover:bg-cafe-700"
          >
            {busy ? "Đang lưu..." : isEdit ? "Cập nhật" : "Thêm mới"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
