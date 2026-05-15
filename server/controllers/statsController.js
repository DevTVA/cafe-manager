import Order from "../models/Order.js";
import User from "../models/User.js";

// GET /api/stats/overview
export const getOverview = async (req, res, next) => {
  try {
    const [totalRevenue, totalOrders, totalCustomers, pendingOrders] =
      await Promise.all([
        Order.aggregate([
          { $match: { status: "completed" } },
          { $group: { _id: null, total: { $sum: "$totalAmount" } } },
        ]),
        Order.countDocuments({ status: "completed" }),
        User.countDocuments({ role: "customer" }),
        Order.countDocuments({ status: { $in: ["pending", "preparing"] } }),
      ]);

    res.json({
      totalRevenue: totalRevenue[0]?.total || 0,
      totalOrders,
      totalCustomers,
      pendingOrders,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/stats/revenue?period=7  (7 | 30 | 365 ngày)
export const getRevenue = async (req, res, next) => {
  try {
    const days = parseInt(req.query.period) || 7;
    const from = new Date();
    from.setDate(from.getDate() - days + 1);
    from.setHours(0, 0, 0, 0);

    const data = await Order.aggregate([
      { $match: { status: "completed", completedAt: { $gte: from } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$completedAt" } },
          revenue: { $sum: "$totalAmount" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Fill ngày thiếu = 0
    const result = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(from);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().split("T")[0];
      const found = data.find((x) => x._id === key);
      result.push({
        date: key,
        revenue: found?.revenue || 0,
        orders: found?.orders || 0,
      });
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/stats/top-products?limit=5
export const getTopProducts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const data = await Order.aggregate([
      { $match: { status: "completed" } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          name: { $first: "$items.name" },
          quantity: { $sum: "$items.quantity" },
          revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
        },
      },
      { $sort: { quantity: -1 } },
      { $limit: limit },
    ]);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// GET /api/stats/orders-by-status
export const getOrdersByStatus = async (req, res, next) => {
  try {
    const data = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    res.json(data);
  } catch (err) {
    next(err);
  } 
};
