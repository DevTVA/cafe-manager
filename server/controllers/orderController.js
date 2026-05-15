import Order from "../models/Order.js";
import Product from "../models/Product.js";

// POST /api/orders  – customer / staff
export const createOrder = async (req, res, next) => {
  try {
    const { items, note, type } = req.body;
    if (!items?.length)
      return res.status(400).json({ message: "Đơn hàng trống" });

    // Lấy giá thực từ DB, tạo snapshot
    const snapItems = await Promise.all(
      items.map(async ({ product, quantity }) => {
        const p = await Product.findById(product);
        if (!p)
          throw Object.assign(new Error(`Sản phẩm không tồn tại`), {
            status: 400,
          });
        if (!p.isAvailable)
          throw Object.assign(new Error(`"${p.name}" hiện không có sẵn`), {
            status: 400,
          });
        return { product: p._id, name: p.name, price: p.price, quantity };
      }),
    );

    const totalAmount = snapItems.reduce((s, i) => s + i.price * i.quantity, 0);
    const order = await Order.create({
      customer: req.user._id,
      items: snapItems,
      totalAmount,
      note,
      type: type || (req.user.role === "staff" ? "instore" : "online"),
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders  – admin: tất cả | customer: của mình
export const getOrders = async (req, res, next) => {
  try {
    const { status, type, from, to } = req.query;
    const filter = {};

    if (req.user.role === "customer") filter.customer = req.user._id;
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const orders = await Order.find(filter)
      .populate("customer", "name email phone")
      .populate("handledBy", "name")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/:id
export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer", "name email phone")
      .populate("items.product", "name image");
    if (!order)
      return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

    // Customer chỉ xem đơn của mình
    if (
      req.user.role === "customer" &&
      order.customer._id.toString() !== req.user._id.toString()
    )
      return res.status(403).json({ message: "Không có quyền" });

    res.json(order);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/orders/:id/status  – staff / admin
const STATUS_FLOW = {
  pending: ["preparing", "cancelled"],
  preparing: ["ready", "cancelled"],
  ready: ["completed"],
  completed: [],
  cancelled: [],
};

export const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

    if (!STATUS_FLOW[order.status].includes(status))
      return res
        .status(400)
        .json({
          message: `Không thể chuyển từ "${order.status}" → "${status}"`,
        });

    order.status = status;
    order.handledBy = req.user._id;
    await order.save();
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/orders/:id  – admin only (huỷ cứng)
export const deleteOrder = async (req, res, next) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xoá đơn hàng" });
  } catch (err) {
    next(err);
  }
};
