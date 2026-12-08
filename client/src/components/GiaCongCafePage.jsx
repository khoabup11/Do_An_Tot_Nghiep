import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./GiaCongCafePage.css";

export default function GiaCongCafePage() {
  const [processings, setProcessings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProcessings = async () => {
      try {
        const res = await api.get("/public/processings");
        setProcessings(res.data.data || []);
      } catch (err) {
        console.error("❌ Lỗi khi tải dữ liệu gia công:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProcessings();
  }, []);

  const processSteps = [
    { 
      icon: "📞", 
      title: "Liên hệ", 
      content: "Khách hàng liên hệ công ty qua hotline 1900 121 314. Được tư vấn và báo giá dịch vụ rang gia công." 
    },
    { 
      icon: "🎯", 
      title: "Lựa chọn phương thức", 
      content: "• Sử dụng nguồn hàng cà phê chất lượng của chúng tôi: hạt Robusta, Arabica (Moka, Catimor).\n• Tự vận chuyển hàng nhân sống đến nhà máy để thuê rang." 
    },
    { 
      icon: "📝", 
      title: "Đến nhà máy ký hợp đồng", 
      content: "Khuyến khích khách hàng đến trực tiếp để cảm nhận sản phẩm và test thử mẫu cà phê miễn phí." 
    },
    { 
      icon: "💳", 
      title: "Thanh toán", 
      content: "Khách hàng tiến hành thanh toán bằng tiền mặt hoặc chuyển khoản ngân hàng." 
    },
    { 
      icon: "🔥", 
      title: "Tiến hành cung cấp/rang", 
      content: "Sử dụng máy rang công suất lớn, 120kg/mẻ. Khách hàng có thể theo dõi và nhận hàng." 
    },
    { 
      icon: "✅", 
      title: "Kiểm định chất lượng", 
      content: "Khách hàng kiểm định về hương vị, màu sắc, hạt cafe rang đủ nhiệt độ..." 
    },
    { 
      icon: "📦", 
      title: "Đóng gói", 
      content: "Theo yêu cầu khách hàng, có thể sử dụng bao bì sẵn hoặc thiết kế riêng. Hỗ trợ xay/trộn nếu cần." 
    },
    { 
      icon: "🚚", 
      title: "Vận chuyển hàng", 
      content: "Giao miễn phí TP.HCM, tỉnh khác bao gồm ra chành xe theo chỉ định, chi phí bốc vác mỗi bên chịu một đầu." 
    }
  ];

  const packingData = {
    rangMoc: [
      { weight: "250g", pricePerBag: "1.350", pricePerBox: "27.000" },
      { weight: "500g", pricePerBag: "2.000", pricePerBox: "38.000" },
      { weight: "1kg", pricePerBag: "3.200", pricePerBox: "32.000" }
    ],
    rangMocXay: [
      { weight: "250g", pricePerBag: "1.600", pricePerBox: "27.000" },
      { weight: "500g", pricePerBag: "3.000", pricePerBox: "38.000" },
      { weight: "1kg", pricePerBag: "4.200", pricePerBox: "32.000" }
    ]
  };

  const qualityFeatures = [
    { icon: "🌱", text: "Cà phê nhân đạt tiêu chuẩn xuất khẩu, sàng 18, chế biến khô/ướt, sạch, bắn màu, đánh bóng" },
    { icon: "⚙️", text: "Máy rang Đức Hot Air, công suất 120kg/mẻ" },
    { icon: "👨‍🔧", text: "Thợ rang có 25 năm kinh nghiệm, đạt chứng chỉ SCA" },
    { icon: "☕", text: "Cà phê rang chín đều, sạch, ngon, bảo vệ sức khỏe" },
    { icon: "📊", text: "Có thể đáp ứng mọi nhu cầu rang từ 5kg đến 100 tấn, mọi gu cà phê" }
  ];

  if (loading) {
    return (
      <div className="gia-cong-cafe">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gia-cong-cafe">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">🔧 Dịch vụ Gia công Cà phê Chuyên nghiệp</h1>
        <p className="hero-subtitle">Rang, xay, đóng gói theo yêu cầu - Chất lượng cao, giá cả hợp lý</p>
      </div>

      {/* Bảng giá rang cà phê */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">💰 Bảng giá rang cà phê</h2>
          <p className="section-description">Giá dịch vụ gia công cà phê theo từng phương thức</p>
        </div>
        {processings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>Chưa có dữ liệu gia công</p>
          </div>
        ) : (
          <div className="pricing-grid">
            {processings.map((item) => (
              <div key={item._id} className="pricing-card">
                <div className="pricing-icon">🏭</div>
                <h3 className="pricing-name">{item.name || "-"}</h3>
                <div className="pricing-price">
                  <span className="price-value">{item.method || "-"}</span>
                </div>
                {item.description && (
                  <p className="pricing-description">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Chi phí đóng gói */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">📦 Chi phí gia công đóng gói bao bì</h2>
          <p className="section-description">Bảng giá đóng gói theo từng loại và khối lượng</p>
        </div>
        
        <div className="packing-section">
          <div className="packing-type">
            <h3 className="packing-title">
              <span className="packing-icon">☕</span>
              Rang mộc không xay
            </h3>
            <div className="packing-table-wrapper">
              <table className="packing-table">
                <thead>
                  <tr>
                    <th>Khối lượng</th>
                    <th>Giá gói (VND)</th>
                    <th>Giá thùng (VND)</th>
                  </tr>
                </thead>
                <tbody>
                  {packingData.rangMoc.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.weight}</strong></td>
                      <td>{row.pricePerBag}</td>
                      <td>{row.pricePerBox}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="packing-type">
            <h3 className="packing-title">
              <span className="packing-icon">🌰</span>
              Rang mộc có xay
            </h3>
            <div className="packing-table-wrapper">
              <table className="packing-table">
                <thead>
                  <tr>
                    <th>Khối lượng</th>
                    <th>Giá gói (VND)</th>
                    <th>Giá thùng (VND)</th>
                  </tr>
                </thead>
                <tbody>
                  {packingData.rangMocXay.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.weight}</strong></td>
                      <td>{row.pricePerBag}</td>
                      <td>{row.pricePerBox}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="note-box">
          <p className="note-text">
            <strong>📌 Lưu ý:</strong> Bao bì do khách hàng cung cấp; nếu cần bao bì trơn, vui lòng liên hệ để báo giá.
          </p>
        </div>
      </section>

      {/* Thông tin chất lượng */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">⭐ Thông tin chất lượng & dịch vụ</h2>
          <p className="section-description">Cam kết chất lượng và dịch vụ hàng đầu</p>
        </div>
        <div className="quality-grid">
          {qualityFeatures.map((feature, idx) => (
            <div key={idx} className="quality-card">
              <div className="quality-icon">{feature.icon}</div>
              <p className="quality-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quy trình dịch vụ */}
      <section className="section process-section">
        <div className="section-header">
          <h2 className="section-title">🔄 Quy trình dịch vụ rang gia công</h2>
          <p className="section-description">8 bước đơn giản để có cà phê rang chất lượng</p>
        </div>
        <div className="process-timeline">
          {processSteps.map((step, i) => (
            <div key={i} className="process-step-card">
              <div className="step-number-badge">{i + 1}</div>
              <div className="step-icon">{step.icon}</div>
              <div className="step-content">
                <h4 className="step-title">{step.title}</h4>
                <p className="step-text" style={{ whiteSpace: "pre-line" }}>{step.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Sẵn sàng bắt đầu?</h2>
          <p className="cta-text">Liên hệ ngay để được tư vấn và báo giá chi tiết</p>
          <a href="tel:0914931123" className="cta-button">
            📞 Gọi ngay: 0914931123
          </a>
        </div>
      </section>
    </div>
  );
}
