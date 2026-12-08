import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./ThuMuaCafePage.css";

export default function ThuMuaCafePage() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchPurchases = async () => {
      try {
        const res = await api.get("/public/purchases");
        setPurchases(Array.isArray(res.data?.data) ? res.data.data : Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Lỗi khi lấy purchases:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  const coffeeTuoi = purchases.filter((p) => p.type === "tươi");
  const coffeeKho = purchases.filter((p) => p.type === "khô");

  const processSteps = [
    {
      icon: "📞",
      title: "Liên hệ & Đăng ký thu mua",
      description: "Khách hàng liên hệ qua hotline hoặc website để cung cấp thông tin về sản phẩm cà phê cần bán (loại, trọng lượng, chất lượng)."
    },
    {
      icon: "📦",
      title: "Kiểm tra & Đánh giá chất lượng",
      description: "Đội ngũ kỹ thuật của chúng tôi đến tận nơi để kiểm tra, đánh giá mẫu cà phê tươi hoặc khô theo tiêu chuẩn chất lượng."
    },
    {
      icon: "💰",
      title: "Thỏa thuận & Báo giá",
      description: "Sau khi kiểm tra, hai bên sẽ thống nhất giá thu mua theo thị trường và điều kiện thực tế để đảm bảo lợi ích đôi bên."
    },
    {
      icon: "🚚",
      title: "Thu gom & Thanh toán",
      description: "Chúng tôi tiến hành thu gom tận nơi và thanh toán nhanh chóng qua chuyển khoản hoặc tiền mặt, đảm bảo minh bạch và uy tín."
    }
  ];

  const qualityBadgeClass = (quality) => {
    const qualityMap = {
      "loại 1": "quality-premium",
      "loại 2": "quality-standard",
      "đặc biệt": "quality-special"
    };
    return qualityMap[quality?.toLowerCase()] || "quality-standard";
  };

  const qualityLabel = (quality) => {
    const labelMap = {
      "loại 1": "⭐ Loại 1",
      "loại 2": "⭐⭐ Loại 2",
      "đặc biệt": "⭐⭐⭐ Đặc biệt"
    };
    return labelMap[quality?.toLowerCase()] || quality;
  };

  if (loading) {
    return (
      <div className="thu-mua-cafe">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="thu-mua-cafe">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">🌱 Thu Mua Cà Phê Theo Yêu Cầu</h1>
        <p className="hero-subtitle">Mua cà phê tươi và khô với giá cả hợp lý, thanh toán nhanh chóng</p>
      </div>

      {/* Cà phê Tươi */}
      <section className="coffee-section">
        <div className="section-header">
          <div className="section-icon">🌿</div>
          <h2 className="section-title">Cà phê Tươi</h2>
          <p className="section-description">Bảng giá thu mua cà phê tươi chất lượng cao</p>
        </div>
        
        <div className="coffee-image-wrapper">
          <img
            src="https://bizweb.dktcdn.net/100/444/989/files/thu-hoach-ca-phe.jpg?v=1729324364616"
            alt="Cà phê Tươi"
            className="coffee-image"
          />
        </div>

        {coffeeTuoi.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>Chưa có dữ liệu cà phê tươi</p>
          </div>
        ) : (
          <div className="purchase-table-wrapper">
            <table className="purchase-table">
              <thead>
                <tr>
                  <th className="product-name-header">Tên sản phẩm</th>
                  <th>Trọng lượng (kg)</th>
                  <th>Chất lượng</th>
                  <th>Giá thu mua</th>
                </tr>
              </thead>
              <tbody>
                {coffeeTuoi.map((c) => (
                  <tr key={c._id}>
                    <td className="product-name-cell">
                      <strong>{c.name}</strong>
                    </td>
                    <td className="weight-cell">{c.weight}</td>
                    <td>
                      <span className={`quality-badge ${qualityBadgeClass(c.quality)}`}>
                        {qualityLabel(c.quality)}
                      </span>
                    </td>
                    <td className="price-cell">
                      {c.price ? (
                        <span className="price-value">{c.price.toLocaleString('vi-VN')}₫</span>
                      ) : (
                        <span className="price-na">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Cà phê Khô */}
      <section className="coffee-section">
        <div className="section-header">
          <div className="section-icon">☕</div>
          <h2 className="section-title">Cà phê Khô</h2>
          <p className="section-description">Bảng giá thu mua cà phê khô đã chế biến</p>
        </div>
        
        <div className="coffee-image-wrapper">
          <img
            src="https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2021/12/4/980781/Ca-Phe-4.jpg"
            alt="Cà phê Khô"
            className="coffee-image"
          />
        </div>

        {coffeeKho.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>Chưa có dữ liệu cà phê khô</p>
          </div>
        ) : (
          <div className="purchase-table-wrapper">
            <table className="purchase-table">
              <thead>
                <tr>
                  <th className="product-name-header">Tên sản phẩm</th>
                  <th>Trọng lượng (kg)</th>
                  <th>Chất lượng</th>
                  <th>Giá thu mua</th>
                </tr>
              </thead>
              <tbody>
                {coffeeKho.map((c) => (
                  <tr key={c._id}>
                    <td className="product-name-cell">
                      <strong>{c.name}</strong>
                    </td>
                    <td className="weight-cell">{c.weight}</td>
                    <td>
                      <span className={`quality-badge ${qualityBadgeClass(c.quality)}`}>
                        {qualityLabel(c.quality)}
                      </span>
                    </td>
                    <td className="price-cell">
                      {c.price ? (
                        <span className="price-value">{c.price.toLocaleString('vi-VN')}₫</span>
                      ) : (
                        <span className="price-na">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Quy trình thu mua */}
      <section className="process-section">
        <div className="section-header">
          <h2 className="section-title">🔄 Quy Trình Thu Mua Cà Phê Chuyên Nghiệp</h2>
          <p className="section-description">4 bước đơn giản để bán cà phê với giá tốt nhất</p>
        </div>
        <div className="process-grid">
          {processSteps.map((step, idx) => (
            <div key={idx} className="process-card">
              <div className="process-number">{idx + 1}</div>
              <div className="process-icon">{step.icon}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-description">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Có cà phê cần bán?</h2>
          <p className="cta-text">Liên hệ ngay để được báo giá tốt nhất</p>
          <a href="tel:0914931123" className="cta-button">
            📞 Gọi ngay: 0914931123
          </a>
        </div>
      </section>
    </div>
  );
}
