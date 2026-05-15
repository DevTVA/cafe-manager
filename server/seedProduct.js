// Chạy 1 lần: node seedProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const products = [
  // ── Coffee ───────────────────────────────────────────
  {
    name: "Flat White",
    description: "Espresso đậm đà kết hợp sữa tươi mịn béo",
    price: 45000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400",
  },
  {
    name: "Chicory Milk Coffee",
    description: "Cà phê rễ diếp xoăn thơm nhẹ, vị đặc trưng",
    price: 40000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
  },
  {
    name: "Double Espresso",
    description: "Espresso đôi nguyên chất, đậm và mạnh",
    price: 50000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400",
  },
  {
    name: "Espresso Macchiato",
    description: "Espresso với lớp foam sữa nhẹ phía trên",
    price: 48000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400",
  },
  {
    name: "Cappuccino",
    description: "Espresso, sữa nóng và bọt sữa theo tỉ lệ 1:1:1",
    price: 52000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400",
  },
  {
    name: "Latte",
    description: "Espresso nhẹ nhàng với nhiều sữa nóng mịn",
    price: 52000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400",
  },
  // ── Ice Coffee ────────────────────────────────────────
  {
    name: "Cà Phê Sữa Đá",
    description: "Cà phê phin truyền thống với sữa đặc và đá",
    price: 35000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400",
  },
  {
    name: "Cold Brew",
    description: "Cà phê ủ lạnh 12 tiếng, vị ngọt tự nhiên",
    price: 55000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
  },
  {
    name: "Iced Americano",
    description: "Espresso pha loãng với nước lạnh và đá",
    price: 45000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1562547256-2c5ee93b60b7?w=400",
  },
  // ── Tea ──────────────────────────────────────────────
  {
    name: "Trà Đào Cam Sả",
    description: "Trà hoa quả thơm mát, thanh vị",
    price: 45000,
    category: "tea",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
  },
  {
    name: "Trà Sữa Trân Châu",
    description: "Trà sữa Đài Loan với trân châu đen dẻo",
    price: 50000,
    category: "tea",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
  },
  {
    name: "Matcha Latte",
    description: "Bột matcha Nhật Bản hòa quyện với sữa tươi",
    price: 58000,
    category: "tea",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400",
  },
  // ── Smoothie ─────────────────────────────────────────
  {
    name: "Sinh Tố Bơ",
    description: "Bơ tươi xay mịn với sữa đặc béo ngậy",
    price: 55000,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400",
  },
  {
    name: "Sinh Tố Dâu",
    description: "Dâu tây tươi xay lạnh, chua ngọt hài hòa",
    price: 50000,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400",
  },
  // ── Food ─────────────────────────────────────────────
  {
    name: "Bánh Croissant",
    description: "Bánh sừng bò bơ Pháp, giòn xốp thơm ngon",
    price: 35000,
    category: "food",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
  },
  {
    name: "Bánh Tiramisu",
    description: "Bánh kem Ý với lớp mascarpone và cà phê espresso",
    price: 65000,
    category: "food",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
  },
];

const existing = await Product.countDocuments();
if (existing > 0) {
  console.log(
    `⚠️  Đã có ${existing} sản phẩm trong DB. Xóa hết và seed lại? Sửa file nếu muốn.`,
  );
} else {
  await Product.insertMany(products);
  console.log(`✅ Đã thêm ${products.length} sản phẩm vào menu!`);
}

await mongoose.disconnect();
process.exit(0);
