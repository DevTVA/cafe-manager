import Product from "../models/Product.js";

// GET /api/products  – public
export const getProducts = async (req, res, next) => {
  try {
    const { category, available, search, sort } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (available) filter.isAvailable = available === "true";
    if (search) filter.name = { $regex: search, $options: "i" };

    const sortMap = {
      newest: { createdAt: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      top_rated: { avgRating: -1 },
    };
    const sortOpt = sortMap[sort] || { createdAt: -1 };

    const products = await Product.find(filter).sort(sortOpt);
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// GET /api/products/:id  – public
export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// POST /api/products  – admin only
export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, image } = req.body;
    if (!name || !price)
      return res.status(400).json({ message: "Thiếu tên hoặc giá" });

    const product = await Product.create({
      name,
      description,
      price,
      category,
      image,
    });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// PUT /api/products/:id  – admin only
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/products/:id  – admin only
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json({ message: "Đã xóa sản phẩm" });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/products/:id/toggle  – admin only (bật/tắt available nhanh)
export const toggleAvailable = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    product.isAvailable = !product.isAvailable;
    await product.save();
    res.json(product);
  } catch (err) {
    next(err);
  }
};
