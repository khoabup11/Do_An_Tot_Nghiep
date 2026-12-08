import React from "react";
import "./ConsultingTeamPage.css";

export default function ConsultingTeamPage() {
  return (
    <div className="consulting-team-page">
      {/* Hero Section */}
      <div className="consulting-hero">
        <div className="hero-content">
          <h1 className="hero-title">🤝 Đội Ngũ Tư Vấn Chuyên Nghiệp</h1>
          <p className="hero-subtitle">
            Đồng hành cùng bạn trên mọi bước đường kinh doanh cà phê
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="consulting-container">
        {/* Introduction Section */}
        <section className="consulting-section">
          <div className="section-header">
            <h2 className="section-title">Vì sao chọn chúng tôi?</h2>
            <div className="title-underline"></div>
          </div>
          <p className="section-text">
            Với hơn <strong>30 năm kinh nghiệm</strong> trong ngành cà phê, đội ngũ tư vấn của DeliCoffee 
            sẵn sàng hỗ trợ bạn từ khâu lựa chọn nguyên liệu, quy trình sản xuất, đến chiến lược kinh doanh. 
            Chúng tôi cam kết mang đến giải pháp tối ưu nhất cho doanh nghiệp của bạn.
          </p>
        </section>

        {/* Services Grid */}
        <section className="consulting-section">
          <div className="section-header">
            <h2 className="section-title">Dịch vụ tư vấn</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">☕</div>
              <h3 className="service-title">Tư vấn chọn nguyên liệu</h3>
              <p className="service-text">
                Hướng dẫn lựa chọn loại cà phê phù hợp với nhu cầu, ngân sách và thị trường mục tiêu của bạn.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🔬</div>
              <h3 className="service-title">Tư vấn quy trình sản xuất</h3>
              <p className="service-text">
                Thiết kế quy trình rang xay, đóng gói tối ưu, đảm bảo chất lượng và hiệu quả sản xuất.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3 className="service-title">Tư vấn kinh doanh</h3>
              <p className="service-text">
                Chiến lược marketing, định vị thương hiệu, và mô hình kinh doanh bền vững.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🏆</div>
              <h3 className="service-title">Tư vấn chứng nhận</h3>
              <p className="service-text">
                Hỗ trợ đạt các chứng nhận chất lượng: FSSC 22000, HALAL, GMP, HVNCLC.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🌐</div>
              <h3 className="service-title">Tư vấn xuất khẩu</h3>
              <p className="service-text">
                Hướng dẫn quy trình xuất khẩu, đáp ứng tiêu chuẩn quốc tế và mở rộng thị trường.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">💼</div>
              <h3 className="service-title">Tư vấn đầu tư</h3>
              <p className="service-text">
                Đánh giá cơ hội đầu tư, phân tích rủi ro và lập kế hoạch phát triển dài hạn.
              </p>
            </div>
          </div>
        </section>

        {/* Team Stats */}
        <section className="consulting-section">
          <div className="section-header">
            <h2 className="section-title">Đội ngũ của chúng tôi</h2>
            <div className="title-underline"></div>
          </div>
          <div className="team-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Chuyên gia</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Dự án tư vấn</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">30+</div>
              <div className="stat-label">Năm kinh nghiệm</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Khách hàng hài lòng</div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="consulting-section">
          <div className="section-header">
            <h2 className="section-title">Quy trình tư vấn</h2>
            <div className="title-underline"></div>
          </div>
          <div className="process-timeline">
            <div className="timeline-item">
              <div className="timeline-number">1</div>
              <div className="timeline-content">
                <h3>Tiếp nhận yêu cầu</h3>
                <p>Lắng nghe và phân tích nhu cầu cụ thể của khách hàng</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-number">2</div>
              <div className="timeline-content">
                <h3>Đánh giá & Phân tích</h3>
                <p>Khảo sát thực tế, đánh giá hiện trạng và xác định điểm mạnh/yếu</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-number">3</div>
              <div className="timeline-content">
                <h3>Đề xuất giải pháp</h3>
                <p>Xây dựng kế hoạch chi tiết, đề xuất giải pháp tối ưu và báo giá</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-number">4</div>
              <div className="timeline-content">
                <h3>Triển khai & Hỗ trợ</h3>
                <p>Đồng hành trong quá trình triển khai và hỗ trợ sau dự án</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="consulting-section contact-section">
          <div className="section-header">
            <h2 className="section-title">Liên hệ tư vấn</h2>
            <div className="title-underline"></div>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3 className="contact-title">Hotline tư vấn</h3>
              <p className="contact-info">
                <a href="tel:0914931123" className="contact-link">0914 931 123</a>
              </p>
              <p className="contact-note">Thứ 2 - Chủ nhật: 8:00 - 20:00</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3 className="contact-title">Email tư vấn</h3>
              <p className="contact-info">
                <a href="mailto:deliciouscf@gmail.com" className="contact-link">deliciouscf@gmail.com</a>
              </p>
              <p className="contact-note">Phản hồi trong vòng 24 giờ</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3 className="contact-title">Văn phòng tư vấn</h3>
              <p className="contact-info">
                88 Bạch Đằng<br />
                Hải Châu, Đà Nẵng
              </p>
              <p className="contact-note">Đặt lịch hẹn trước để được phục vụ tốt nhất</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Sẵn sàng bắt đầu?</h2>
            <p className="cta-text">
              Hãy liên hệ với chúng tôi ngay hôm nay để nhận được tư vấn miễn phí và giải pháp phù hợp nhất!
            </p>
            <div className="cta-buttons">
              <a href="tel:0914931123" className="btn-cta-primary">
                📞 Gọi ngay: 0914 931 123
              </a>
              <a href="mailto:deliciouscf@gmail.com" className="btn-cta-secondary">
                📧 Gửi email
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

