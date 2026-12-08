import React from "react";
import "./AffiliatePolicyPage.css";

export default function AffiliatePolicyPage() {
  const benefits = [
    {
      icon: "💰",
      title: "Hoa hồng hấp dẫn",
      description: "Nhận hoa hồng lên đến 15% cho mỗi đơn hàng thành công"
    },
    {
      icon: "📊",
      title: "Theo dõi hiệu quả",
      description: "Hệ thống theo dõi đơn hàng minh bạch, chính xác"
    },
    {
      icon: "🎁",
      title: "Ưu đãi đặc biệt",
      description: "Nhận các ưu đãi và khuyến mãi độc quyền cho đối tác"
    },
    {
      icon: "🚀",
      title: "Hỗ trợ marketing",
      description: "Cung cấp tài liệu, hình ảnh và công cụ marketing"
    }
  ];

  const commissionRates = [
    { level: "Cơ bản", rate: "5%", minOrders: "0 đơn/tháng" },
    { level: "Bạc", rate: "8%", minOrders: "10 đơn/tháng" },
    { level: "Vàng", rate: "12%", minOrders: "30 đơn/tháng" },
    { level: "Kim cương", rate: "15%", minOrders: "50 đơn/tháng" }
  ];

  return (
    <div className="affiliate-policy-page">
      <div className="affiliate-hero">
        <div className="affiliate-hero-content">
          <h1 className="affiliate-hero-title">Chính sách Affiliate</h1>
          <p className="affiliate-hero-subtitle">
            Trở thành đối tác của DeliCoffee và kiếm thu nhập từ việc giới thiệu sản phẩm
          </p>
        </div>
      </div>

      <div className="affiliate-container">
        <section className="affiliate-section">
          <div className="section-header">
            <h2 className="section-title">Tại sao chọn DeliCoffee?</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              Chương trình Affiliate của chúng tôi mang đến cơ hội kiếm thu nhập thụ động 
              cho các đối tác trên toàn quốc.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="affiliate-section">
          <div className="section-header">
            <h2 className="section-title">Bảng hoa hồng</h2>
            <div className="title-underline"></div>
          </div>

          <div className="commission-table">
            <table>
              <thead>
                <tr>
                  <th>Cấp độ</th>
                  <th>Hoa hồng</th>
                  <th>Yêu cầu</th>
                </tr>
              </thead>
              <tbody>
                {commissionRates.map((rate, index) => (
                  <tr key={index}>
                    <td><strong>{rate.level}</strong></td>
                    <td className="rate-cell">{rate.rate}</td>
                    <td>{rate.minOrders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="affiliate-section">
          <div className="section-header">
            <h2 className="section-title">Quy trình đăng ký</h2>
            <div className="title-underline"></div>
          </div>

          <div className="steps-list">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">Đăng ký tài khoản</h3>
                <p className="step-description">
                  Điền form đăng ký với thông tin đầy đủ và chính xác
                </p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">Xét duyệt</h3>
                <p className="step-description">
                  Chúng tôi sẽ xét duyệt đơn đăng ký trong vòng 2-3 ngày làm việc
                </p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">Nhận link Affiliate</h3>
                <p className="step-description">
                  Sau khi được duyệt, bạn sẽ nhận link Affiliate và tài liệu marketing
                </p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3 className="step-title">Bắt đầu kiếm thu nhập</h3>
                <p className="step-description">
                  Chia sẻ link và bắt đầu nhận hoa hồng từ các đơn hàng thành công
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="affiliate-section">
          <div className="section-header">
            <h2 className="section-title">Quy định thanh toán</h2>
            <div className="title-underline"></div>
          </div>

          <div className="payment-rules">
            <ul className="rules-list">
              <li>Hoa hồng được tính dựa trên giá trị đơn hàng sau khi khấu trừ giảm giá và phí vận chuyển</li>
              <li>Thanh toán hoa hồng vào ngày 15 hàng tháng cho các đơn hàng đã hoàn thành trong tháng trước</li>
              <li>Hoa hồng chỉ được tính cho đơn hàng thành công (khách hàng đã nhận hàng và không đổi trả)</li>
              <li>Phương thức thanh toán: Chuyển khoản ngân hàng hoặc ví điện tử</li>
              <li>Mức hoa hồng tối thiểu để rút tiền: 200.000đ</li>
            </ul>
          </div>
        </section>

        <section className="affiliate-cta">
          <div className="cta-box">
            <h2 className="cta-title">Sẵn sàng bắt đầu?</h2>
            <p className="cta-text">
              Đăng ký ngay để trở thành đối tác Affiliate của DeliCoffee
            </p>
            <div className="cta-buttons">
              <a href="tel:0914931123" className="cta-button-primary">
                📞 Gọi ngay: 0914 931 123
              </a>
              <a href="mailto:deliciouscf@gmail.com" className="cta-button-secondary">
                📧 Email: deliciouscf@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

