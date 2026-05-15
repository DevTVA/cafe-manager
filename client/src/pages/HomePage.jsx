import { Component, Fragment } from "react";
import { Link } from "react-router-dom";

const Check = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#f5a623" />
    <path
      d="M7 12l3 3 7-7"
      stroke="#3d1a00"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

class HomePage extends Component {
  state = {
    provide: [
      "Hạt cà phê chất lượng cao, nguồn gốc rõ ràng từ các vùng trồng nổi tiếng",
      "Thực đơn đồ ăn lành mạnh, có thể yêu cầu tuỳ chỉnh nguyên liệu",
      "Nhân viên tư vấn nhiệt tình, hỗ trợ chọn món phù hợp khẩu vị",
      "Đặt hàng online nhanh chóng, nhận tại quán hoặc giao tận nơi",
    ],
    reviews: [
      {
        name: "Nguyễn Văn Minh",
        location: "TP. Hồ Chí Minh",
        rating: 5,
        text: "Quán có không gian rất thoải mái, wifi tốt, cà phê ngon. Mình đặt hàng online nhanh lắm. Rất recommend!",
      },
      {
        name: "Trần Thị Lan",
        location: "Hà Nội",
        rating: 5,
        text: "Mình thích nhất là Cà Phê Sữa Đá ở đây, đậm vừa phải, không quá ngọt. Lần nào đến cũng gọi món này.",
      },
      {
        name: "Lê Hoàng Nam",
        location: "Đà Nẵng",
        rating: 4,
        text: "Cappuccino pha rất chuẩn vị, bọt sữa mịn. Bánh croissant ăn kèm thì tuyệt vời. Không gian yên tĩnh.",
      },
    ],
    favorites: [
      {
        name: "Cà Phê Sữa Đá",
        price: "35.000đ",
        image:
          "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400",
        features: [
          "Cà phê phin truyền thống",
          "Sữa đặc Ông Thọ",
          "Đá viên mát lạnh",
          "Có thể thay sữa tươi",
        ],
      },
      {
        name: "Cappuccino",
        price: "52.000đ",
        image:
          "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400",
        features: [
          "Espresso đậm đà",
          "Sữa nóng mịn béo",
          "Bọt sữa tỉ lệ 1:1:1",
          "Nóng hoặc lạnh tuỳ chọn",
        ],
      },
      {
        name: "Matcha Latte",
        price: "58.000đ",
        image:
          "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400",
        features: [
          "Bột matcha Nhật Bản",
          "Sữa tươi mịn béo",
          "Không chứa cà phê",
          "Tốt cho sức khoẻ",
        ],
      },
    ],
  };

  render() {
    return (
      <Fragment>
        {/* NAVBAR */}
        <header className="sticky top-0 z-50 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-3xl">☕</span>
              <span
                className="text-xl font-extrabold"
                style={{ color: "#3d1a00" }}
              >
                cafe<span style={{ color: "#f5a623" }}>.</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link to="/" style={{ color: "#f5a623" }} className="font-bold">
                Trang chủ
              </Link>
              <Link
                to="/menu"
                className="text-gray-600 hover:text-yellow-500 transition"
              >
                Menu
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-bold text-gray-700 hover:text-yellow-600 transition px-2"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="text-sm font-bold px-5 py-2.5 rounded-full shadow transition hover:opacity-90"
                style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
              >
                Đăng ký
              </Link>
            </div>
          </div>
        </header>

        <main>
          {/* HERO */}
          <section
            className="bg-cover bg-center py-24 text-white"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.55)),url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400')",
            }}
          >
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-col gap-6 w-full md:w-1/2">
                <h2 className="text-4xl font-extrabold leading-tight">
                  Bắt Đầu Ngày Mới Với{" "}
                  <span style={{ color: "#f5a623" }}>Cà Phê</span> và Bữa Ăn
                  Ngon
                </h2>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Chúng tôi mang đến những hạt cà phê chất lượng cao, hương vị
                  tuyệt hảo và thực đơn phong phú được làm từ tình yêu.
                </p>
                <div>
                  <Link
                    to="/menu"
                    className="inline-block font-bold px-8 py-4 rounded-xl shadow-lg transition hover:opacity-90"
                    style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
                  >
                    Khám phá Menu →
                  </Link>
                </div>
              </div>

              {/* Stats card */}
              <div
                className="relative bg-white mt-20 mb-[-9rem] rounded-2xl shadow-2xl
                flex flex-col md:flex-row justify-center items-center text-center md:text-left"
                style={{ color: "#3d1a00" }}
              >
                {[
                  { icon: "☕", value: "50+", label: "Loại đồ uống" },
                  { icon: "❤️", value: "1.000+", label: "Khách hàng" },
                  { icon: "⭐", value: "4.8", label: "Đánh giá trung bình" },
                ].map(({ icon, value, label }, i, a) => (
                  <aside
                    key={label}
                    className={`flex-1 py-5 md:py-7 flex flex-col md:flex-row justify-center
                      gap-3 md:gap-6 items-center
                      ${i < a.length - 1 ? "border-b md:border-b-0 md:border-r-2 border-gray-200" : ""}`}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: "#fef3c7" }}
                    >
                      {icon}
                    </div>
                    <div>
                      <p className="text-xl font-extrabold">{value}</p>
                      <p className="text-sm text-gray-500">{label}</p>
                    </div>
                  </aside>
                ))}
              </div>
            </div>
          </section>

          <div className="mb-8 md:mb-32" />

          {/* WE PROVIDE */}
          <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <img
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700"
                alt="barista"
                className="rounded-2xl shadow-lg w-full object-cover"
                style={{ maxHeight: 420 }}
              />
            </div>
            <div className="flex-1 flex flex-col justify-center gap-5">
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "#f5a623" }}
              >
                Tại sao chọn chúng tôi
              </p>
              <h2
                className="text-3xl font-extrabold leading-snug"
                style={{ color: "#3d1a00" }}
              >
                Chúng Tôi Mang Đến Cà Phê Ngon
                <br />
                và Bữa Ăn Lành Mạnh
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Khám phá thực đơn phong phú với nhiều lựa chọn độc đáo, được chế
                biến từ nguyên liệu tươi ngon mỗi ngày.
              </p>
              <ul className="flex flex-col gap-4">
                {this.state.provide.map((text, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-gray-600 text-sm"
                  >
                    <Check /> {text}
                  </li>
                ))}
              </ul>
              <Link
                to="/menu"
                className="w-fit font-bold px-7 py-3 rounded-full border-2 transition hover:bg-yellow-50"
                style={{ borderColor: "#f5a623", color: "#92400e" }}
              >
                Xem toàn bộ menu
              </Link>
            </div>
          </section>

          {/* PEOPLE'S FAVORITE */}
          <section
            className="px-6 py-20"
            style={{ backgroundColor: "#fffbeb" }}
          >
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col items-center mb-14 text-center">
                <p
                  className="text-sm font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "#f5a623" }}
                >
                  Được yêu thích nhất
                </p>
                <h2
                  className="text-4xl font-extrabold"
                  style={{ color: "#3d1a00" }}
                >
                  Món Khách Hàng Yêu Thích
                </h2>
                <p className="text-gray-500 text-sm mt-3 max-w-md">
                  Hãy thử và cảm nhận — biết đâu đó cũng là món yêu thích của
                  bạn!
                </p>
              </div>
              <div className="flex flex-row flex-wrap justify-center gap-8">
                {this.state.favorites.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center border-2 rounded-2xl px-6 py-10 gap-5
                      bg-white hover:shadow-2xl transition-shadow w-full sm:w-72"
                    style={{ borderColor: "#fde68a" }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-36 h-36 rounded-full object-cover shadow-md mb-4"
                      style={{ border: "4px solid #f5a623" }}
                    />
                    <h3
                      className="text-lg font-bold"
                      style={{ color: "#3d1a00" }}
                    >
                      {item.name}
                    </h3>
                    <ul className="flex flex-col gap-3 w-full mb-2">
                      {item.features.map((f, j) => (
                        <li
                          key={j}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >
                          <Check /> {f}
                        </li>
                      ))}
                    </ul>
                    <p
                      className="text-2xl font-extrabold"
                      style={{ color: "#92400e" }}
                    >
                      {item.price}
                    </p>
                    <Link
                      to="/menu"
                      className="font-bold px-8 py-3 rounded-full transition hover:opacity-90"
                      style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
                    >
                      Đặt ngay
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* REVIEWS */}
          <section className="max-w-6xl mx-auto px-6 py-20">
            <div className="flex flex-col items-center mb-14 text-center">
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-2"
                style={{ color: "#f5a623" }}
              >
                Khách hàng nói gì
              </p>
              <h2
                className="text-4xl font-extrabold"
                style={{ color: "#3d1a00" }}
              >
                Được Yêu Mến Bởi
                <br />
                Hàng Nghìn Khách Hàng
              </h2>
              <p className="text-gray-500 text-sm mt-3 max-w-md">
                Đây là những câu chuyện của khách hàng đã đến trải nghiệm tại
                quán.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row gap-6">
              {this.state.reviews.map((r, i) => (
                <div
                  key={i}
                  className="flex-1 border-2 rounded-2xl p-7 space-y-4 hover:shadow-2xl transition-shadow"
                  style={{ borderColor: "#fde68a", backgroundColor: "#fffbeb" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center
                      text-2xl font-bold text-white flex-shrink-0"
                      style={{ backgroundColor: "#f5a623" }}
                    >
                      {r.name[0]}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold" style={{ color: "#3d1a00" }}>
                        {r.name}
                      </p>
                      <p className="text-gray-400 text-sm">{r.location}</p>
                    </div>
                    <span
                      className="font-semibold text-sm"
                      style={{ color: "#f5a623" }}
                    >
                      {r.rating}.0 ★
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    "{r.text}"
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* PROMO BANNER */}
          <section className="max-w-6xl mx-auto px-6 relative z-10 mb-6 md:mb-[-6rem]">
            <div
              className="rounded-2xl shadow-xl flex flex-col md:flex-row py-12 px-8 md:px-16
              bg-white items-center text-center md:text-left gap-6 border-2"
              style={{ borderColor: "#fde68a" }}
            >
              <div className="flex-1 space-y-3">
                <p
                  className="text-2xl md:text-3xl font-extrabold"
                  style={{ color: "#3d1a00" }}
                >
                  Xem ưu đãi của chúng tôi hôm nay!
                </p>
                <p className="text-gray-500 text-sm">
                  Khám phá các deal hấp dẫn và chọn ngay món bạn yêu thích.
                </p>
              </div>
              <div className="hidden lg:block flex-1" />
              <div className="flex-1 flex justify-center md:justify-end">
                <Link
                  to="/menu"
                  className="w-full md:w-3/4 text-center font-bold py-4 rounded-xl shadow-md
                    transition hover:opacity-90 block"
                  style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
                >
                  Xem ưu đãi ngay
                </Link>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer style={{ backgroundColor: "#3d1a00" }}>
          <div className="max-w-6xl mx-auto px-6 pt-32 pb-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">☕</span>
                <span className="text-xl font-extrabold text-white">
                  cafe<span style={{ color: "#f5a623" }}>.</span>
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#fcd34d" }}
              >
                Nơi mỗi tách cà phê là một câu chuyện.
                <br />
                Chúng tôi pha chế bằng tình yêu và sự tận tâm.
              </p>
              <div className="flex gap-3 mt-5">
                {["Facebook", "Instagram", "Zalo"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="text-xs px-3 py-1.5 rounded-full font-semibold hover:opacity-80 transition"
                    style={{ backgroundColor: "#f5a623", color: "#3d1a00" }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-5">Liên kết nhanh</h4>
              <ul className="space-y-3 text-sm" style={{ color: "#fcd34d" }}>
                {[
                  ["Trang chủ", "/"],
                  ["Menu", "/menu"],
                  ["Đăng nhập", "/login"],
                  ["Đăng ký", "/register"],
                ].map(([l, to]) => (
                  <li key={l}>
                    <Link to={to} className="hover:text-yellow-300 transition">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-5">Liên hệ</h4>
              <ul className="space-y-3 text-sm" style={{ color: "#fcd34d" }}>
                <li>📍 [Địa chỉ quán của bạn]</li>
                <li>📞 [Số điện thoại]</li>
                <li>✉️ [Email liên hệ]</li>
                <li>🕐 Mở cửa: 7:00 – 22:00 mỗi ngày</li>
              </ul>
            </div>
          </div>
          <div
            className="px-6 py-5 text-center text-xs"
            style={{ borderTop: "1px solid #57290b", color: "#92400e" }}
          >
            © {new Date().getFullYear()} Cafe Manager. Xây dựng bởi{" "}
            <span style={{ color: "#f5a623" }}>[Tên của bạn]</span> – Đồ án
            Fullstack Web.
          </div>
        </footer>
      </Fragment>
    );
  }
}

export default HomePage;
