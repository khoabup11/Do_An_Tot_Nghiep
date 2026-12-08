import React from "react";
import "./FastDeliveryPage.css";

export default function FastDeliveryPage() {
  return (
    <div className="delivery-page">
      {/* Hero Section */}
      <div className="delivery-hero">
        <div className="hero-content">
          <h1 className="hero-title">🚛 Giao Hàng Nhanh Chóng</h1>
          <p className="hero-subtitle">
            Cam kết giao hàng đúng hẹn, an toàn và tận tâm
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="delivery-container">
        {/* Introduction Section */}
        <section className="delivery-section">
          <div className="section-header">
            <h2 className="section-title">Dịch vụ giao hàng của chúng tôi</h2>
            <div className="title-underline"></div>
          </div>
          <p className="section-text">
            DeliCoffee hiểu rằng thời gian là vàng bạc. Với hệ thống logistics hiện đại và đội ngũ 
            giao hàng chuyên nghiệp, chúng tôi cam kết mang sản phẩm đến tay bạn một cách nhanh chóng, 
            an toàn và đảm bảo chất lượng tốt nhất.
          </p>
        </section>

        {/* Features Grid */}
        <section className="delivery-section">
          <div className="section-header">
            <h2 className="section-title">Ưu điểm vượt trội</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Giao hàng nhanh</h3>
              <p className="feature-text">
                Giao hàng trong 24-48 giờ tại TP. Đà Nẵng và các tỉnh lân cận. 
                Toàn quốc từ 3-5 ngày làm việc.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3 className="feature-title">Đóng gói chuyên nghiệp</h3>
              <p className="feature-text">
                Bao bì chống ẩm, chống va đập, đảm bảo sản phẩm nguyên vẹn đến tay khách hàng.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3 className="feature-title">Theo dõi đơn hàng</h3>
              <p className="feature-text">
                Hệ thống tracking real-time, khách hàng có thể theo dõi đơn hàng mọi lúc mọi nơi.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Bảo hiểm hàng hóa</h3>
              <p className="feature-text">
                Tất cả đơn hàng đều được bảo hiểm, đền bù 100% nếu có sự cố trong quá trình vận chuyển.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Phí ship hợp lý</h3>
              <p className="feature-text">
                Miễn phí ship cho đơn hàng từ 500.000₫. Phí ship linh hoạt theo khoảng cách và trọng lượng.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3 className="feature-title">Đổi trả dễ dàng</h3>
              <p className="feature-text">
                Chính sách đổi trả linh hoạt trong 7 ngày, hỗ trợ thu hồi và giao lại sản phẩm mới.
              </p>
            </div>
          </div>
        </section>

        {/* Delivery Zones */}
        <section className="delivery-section">
          <div className="section-header">
            <h2 className="section-title">Khu vực giao hàng</h2>
            <div className="title-underline"></div>
          </div>
          <div className="zones-grid">
            <div className="zone-card zone-express">
              <div className="zone-icon">⚡</div>
              <h3 className="zone-title">Giao hàng siêu tốc</h3>
              <p className="zone-area">TP. Đà Nẵng</p>
              <p className="zone-time">24 giờ</p>
            </div>
            <div className="zone-card zone-fast">
              <div className="zone-icon">🚀</div>
              <h3 className="zone-title">Giao hàng nhanh</h3>
              <p className="zone-area">Quảng Nam, Quảng Ngãi, Thừa Thiên Huế</p>
              <p className="zone-time">48 giờ</p>
            </div>
            <div className="zone-card zone-standard">
              <div className="zone-icon">🚚</div>
              <h3 className="zone-title">Giao hàng tiêu chuẩn</h3>
              <p className="zone-area">Toàn quốc</p>
              <p className="zone-time">3-5 ngày</p>
            </div>
          </div>
        </section>

        {/* Delivery Process */}
        <section className="delivery-section">
          <div className="section-header">
            <h2 className="section-title">Quy trình giao hàng</h2>
            <div className="title-underline"></div>
          </div>
          <div className="process-steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Xác nhận đơn hàng</h3>
                <p>Sau khi đặt hàng, chúng tôi sẽ gọi điện xác nhận trong vòng 30 phút</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Chuẩn bị & đóng gói</h3>
                <p>Kiểm tra chất lượng, đóng gói cẩn thận và chuẩn bị vận chuyển</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Giao cho đơn vị vận chuyển</h3>
                <p>Bàn giao cho đối tác vận chuyển uy tín và cung cấp mã tracking</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Giao hàng & xác nhận</h3>
                <p>Giao hàng tận nơi, kiểm tra và xác nhận với khách hàng</p>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Rates */}
        <section className="delivery-section">
          <div className="section-header">
            <h2 className="section-title">Bảng giá vận chuyển</h2>
            <div className="title-underline"></div>
          </div>
          <div className="shipping-table-wrapper">
            <table className="shipping-table">
              <thead>
                <tr>
                  <th>Khu vực</th>
                  <th>Thời gian</th>
                  <th>Phí vận chuyển</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>TP. Đà Nẵng</td>
                  <td>24 giờ</td>
                  <td>35.000₫</td>
                  <td>Đơn hàng từ 300.000₫</td>
                </tr>
                <tr>
                  <td>Quảng Nam, Quảng Ngãi, Huế</td>
                  <td>48 giờ</td>
                  <td>35.000₫</td>
                  <td>Miễn phí từ 500.000₫</td>
                </tr>
                <tr>
                  <td>Miền Trung</td>
                  <td>3-4 ngày</td>
                  <td>35.000₫</td>
                  <td>Miễn phí từ 800.000₫</td>
                </tr>
                <tr>
                  <td>Miền Bắc & Miền Nam</td>
                  <td>4-5 ngày</td>
                  <td>35.000₫</td>
                  <td>Miễn phí từ 1.000.000₫</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Contact Section */}
        <section className="delivery-section contact-section">
          <div className="section-header">
            <h2 className="section-title">Liên hệ giao hàng</h2>
            <div className="title-underline"></div>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3 className="contact-title">Hotline giao hàng</h3>
              <p className="contact-info">
                <a href="tel:0914931123" className="contact-link">0914 931 123</a>
              </p>
              <p className="contact-note">Hỗ trợ 24/7</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3 className="contact-title">Email hỗ trợ</h3>
              <p className="contact-info">
                <a href="mailto:deliciouscf@gmail.com" className="contact-link">deliciouscf@gmail.com</a>
              </p>
              <p className="contact-note">Phản hồi trong vòng 2 giờ</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3 className="contact-title">Kho hàng & Trung tâm</h3>
              <p className="contact-info">
                88 Bạch Đằng<br />
                Hải Châu, Đà Nẵng
              </p>
              <p className="contact-note">Nhận hàng trực tiếp tại kho</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Đặt hàng ngay hôm nay!</h2>
            <p className="cta-text">
              Miễn phí giao hàng cho đơn hàng từ 500.000₫. Đặt hàng ngay để nhận ưu đãi đặc biệt!
            </p>
            <div className="cta-buttons">
              <a href="/" className="btn-cta-primary">
                🛒 Mua sắm ngay
              </a>
              <a href="tel:0914931123" className="btn-cta-secondary">
                📞 Gọi tư vấn: 0914 931 123
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

