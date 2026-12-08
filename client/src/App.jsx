import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import BannerSlider from "./components/BannerSlider";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import About from "./components/About";
import ProductSection from "./components/ProductSection";
import PromoCodeSection from "./components/PromoCodeSection";

import AdminDashboard from "./components/AdminDashboard";
import PrivateRouteAdmin from "./components/PrivateRouteAdmin";
import CategoryPage from "./components/CategoryPage";
import GiaCongCafePage from "./components/GiaCongCafePage";
import ThuMuaCafePage from "./components/ThuMuaCafePage";
import AICoffeePage from "./components/AICoffeePage";
import ProductDetail from "./components/ProductDetail";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import ServiceFarm from "./components/ServiceFarm";
import OrderHistory from "./components/OrderHistory";
import ConsultingTeamPage from "./components/ConsultingTeamPage";
import FastDeliveryPage from "./components/FastDeliveryPage";
import BlogPage from "./components/BlogPage";
import ContactPage from "./components/ContactPage";
import StoreSystemPage from "./components/StoreSystemPage";
import ProductAnnouncementPage from "./components/ProductAnnouncementPage";
import AffiliatePolicyPage from "./components/AffiliatePolicyPage";
import CataloguePage from "./components/CataloguePage";
import PolicyPage from "./components/PolicyPage";

// ⚙️ Ngăn Chrome giữ lại vị trí cuộn khi reload
window.history.scrollRestoration = "manual";

// 🧭 Scroll về đầu khi route thay đổi
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

// 👉 Layout client
function ClientLayout({ children }) {
  return (
    <div className="app">
      <Header />
      <div className="main-container">{children}</div>
      <FloatingButtons />
      <Footer />
    </div>
  );
}

// 👉 Layout admin
function AdminLayout({ children }) {
  return <div className="admin-app">{children}</div>;
}

// 👉 Trang đăng nhập
function LoginPage() {
  useEffect(() => {
    window.dispatchEvent(new Event("openLoginForm"));
  }, []);

  return (
    <div style={{ minHeight: "300px", padding: "30px" }}>
      <h2>Đăng nhập tài khoản</h2>
      <p>Vui lòng đăng nhập để tiếp tục.</p>
    </div>
  );
}

// 👉 Trang chủ
function HomePage() {
  return (
    <div className="main deli-home">
      <div className="content deli-home-content">
        <BannerSlider />
        <Sidebar />
        
        {/* Section Mã giảm giá */}
        <PromoCodeSection />
        
        {/* Section Cà phê Nguyên chất */}
        <ProductSection
          categorySlug="ca-phe-nguyen-chat"
          categoryName="Cà Phê Nguyên Chất"
          limit={4}
        />
        
        {/* Section Cà phê Truyền thống */}
        <ProductSection
          categorySlug="ca-phe-truyen-thong"
          categoryName="Cà Phê Truyền Thống"
          limit={4}
        />
        
        {/* Section Cà phê Tiện lợi */}
        <ProductSection
          categorySlug="ca-phe-tien-loi"
          categoryName="Cà Phê Tiện Lợi"
          limit={4}
        />
      </div>
    </div>
  );
}

export default function App() {
  const userId = localStorage.getItem("userId"); // ✅ giả sử bạn lưu userId sau khi đăng nhập

  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* Trang chủ */}
        <Route path="/" element={<ClientLayout><HomePage /></ClientLayout>} />

        {/* Trang đăng nhập */}
        <Route
          path="/login"
          element={
            <ClientLayout>
              <LoginPage />
            </ClientLayout>
          }
        />

        {/* Giới thiệu */}
        <Route path="/about" element={<ClientLayout><About /></ClientLayout>} />

        {/* Blog */}
        <Route path="/blog" element={<ClientLayout><BlogPage /></ClientLayout>} />
        <Route path="/blog/:id" element={<ClientLayout><BlogPage /></ClientLayout>} />

        {/* Liên hệ */}
        <Route path="/contact" element={<ClientLayout><ContactPage /></ClientLayout>} />

        {/* Về chúng tôi */}
        <Route path="/ve-DeliCoffee" element={<ClientLayout><About /></ClientLayout>} />
        <Route path="/he-thong-cua-hang" element={<ClientLayout><StoreSystemPage /></ClientLayout>} />
        <Route path="/cong-bo-san-pham" element={<ClientLayout><ProductAnnouncementPage /></ClientLayout>} />
        <Route path="/chinh-sach-affiliate" element={<ClientLayout><AffiliatePolicyPage /></ClientLayout>} />
        <Route path="/catalogue" element={<ClientLayout><CataloguePage /></ClientLayout>} />

        {/* Quy định & chính sách */}
        <Route path="/dat-hang-thanh-toan" element={<ClientLayout><PolicyPage type="order-payment" /></ClientLayout>} />
        <Route path="/chinh-sach-van-chuyen" element={<ClientLayout><PolicyPage type="shipping" /></ClientLayout>} />
        <Route path="/chinh-sach-bao-hanh-doi-tra" element={<ClientLayout><PolicyPage type="warranty-return" /></ClientLayout>} />
        <Route path="/dieu-khoan-su-dung" element={<ClientLayout><PolicyPage type="terms" /></ClientLayout>} />
        <Route path="/chinh-sach-bao-mat" element={<ClientLayout><PolicyPage type="privacy" /></ClientLayout>} />
        <Route path="/huong-dan-thanh-toan-momo" element={<ClientLayout><PolicyPage type="momo-guide" /></ClientLayout>} />

        {/* Danh mục sản phẩm */}
        <Route path="/category/:slug" element={<ClientLayout><CategoryPage /></ClientLayout>} />

        {/* Chi tiết sản phẩm */}
        <Route path="/product/:id" element={<ClientLayout><ProductDetail /></ClientLayout>} />

        {/* Gia công cà phê */}
        <Route path="/category/gia-cong-ca-phe" element={<ClientLayout><GiaCongCafePage /></ClientLayout>} />

        {/* Thu mua cà phê */}
        <Route path="/category/thu-mua-ca-phe" element={<ClientLayout><ThuMuaCafePage /></ClientLayout>} />

        {/* AI pha cà phê */}
        <Route path="/category/ai-pha-ca-phe" element={<ClientLayout><AICoffeePage /></ClientLayout>} />

        {/* Cho thuê farm */}
        <Route path="/category/cho-thue-farm-trong-ca-phe" element={<ClientLayout><ServiceFarm /></ClientLayout>} />

        {/* Giỏ hàng */}
        <Route path="/cart" element={<ClientLayout><CartPage /></ClientLayout>} />

        {/* Thanh toán */}
        <Route path="/checkout" element={<ClientLayout><CheckoutPage /></ClientLayout>} />

        {/* ✅ Lịch sử đơn hàng */}
        <Route
          path="/orders"
          element={
            <ClientLayout>
              <OrderHistory userId={userId} />
            </ClientLayout>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRouteAdmin>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </PrivateRouteAdmin>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <ClientLayout>
              <h2 style={{ padding: "20px" }}>⚠️ Trang không tồn tại</h2>
            </ClientLayout>
          }
        />
      </Routes>
    </Router>
  );
}
