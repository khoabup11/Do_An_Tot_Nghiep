import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-content">
          <h1 className="hero-title">Giới thiệu DeliCoffee</h1>
          <p className="hero-subtitle">
            Lưu giữ niềm đam mê và bản sắc cà phê Việt
          </p>
        </div>
        <div className="hero-image">
          <img
            src="/deli/hero-deli.webp"
            alt="DeliCoffee"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="about-container">
        {/* Introduction Section */}
        <section className="about-section">
          <div className="section-header">
            <h2 className="section-title">Về chúng tôi</h2>
            <div className="title-underline"></div>
          </div>
          <p className="section-text">
            Bắt đầu từ một quán nhỏ tại Sài Gòn, <strong>DeliCoffee</strong> đã phát triển vững mạnh 
            với hệ thống cửa hàng và nhà máy hiện đại, không ngừng đổi mới nhưng vẫn giữ gìn chất lượng truyền thống. 
            Chúng tôi tự hào là điểm đến yêu thích của những tín đồ yêu cà phê.
          </p>
        </section>

        {/* Values Section */}
        <section className="about-section">
          <div className="section-header">
            <h2 className="section-title">Chất lượng – Tiến bộ – Phát triển</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3 className="value-title">Nguồn gốc</h3>
              <p className="value-text">
                Chúng tôi lựa chọn những hạt cà phê tốt nhất từ các vùng nổi tiếng như 
                <strong> Buôn Ma Thuột, Đắk Nông</strong> và <strong>Lâm Đồng</strong>.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">⚙️</div>
              <h3 className="value-title">Quy trình</h3>
              <p className="value-text">
                Mỗi sản phẩm đều trải qua quy trình rang xay nghiêm ngặt, đóng gói khép kín 
                với các tiêu chuẩn quốc tế.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">🏆</div>
              <h3 className="value-title">Chứng nhận</h3>
              <p className="value-text">
                Thông tin tiêu chuẩn được giới thiệu để tham khảo; chứng nhận chính thức chưa được cung cấp.
              </p>
            </div>
          </div>

          <div className="process-image">
            <img
              src="/deli/collection-deli.webp"
              alt="Quy trình sản xuất"
            />
          </div>
        </section>

        {/* Commitment Section */}
        <section className="about-section">
          <div className="section-header">
            <h2 className="section-title">Giá trị từ thực tế</h2>
            <div className="title-underline"></div>
          </div>
          <div className="commitment-content">
            <div className="commitment-text">
              <p>
                Với sự tin yêu từ khách hàng lâu năm và đối tác kinh doanh, chất lượng và dịch vụ của chúng tôi
                luôn được minh chứng qua từng ly cà phê. Cam kết đồng hành cùng quý khách là giá trị cốt lõi
                giúp DeliCoffee phát triển bền vững và vươn xa.
              </p>
            </div>
            <div className="commitment-stats">
              <div className="stat-item">
                <div className="stat-number">30+</div>
                <div className="stat-label">Năm kinh nghiệm</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Khách hàng hài lòng</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Sản phẩm đa dạng</div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="about-section vision-section">
          <div className="section-header">
            <h2 className="section-title">Tầm nhìn tương lai</h2>
            <div className="title-underline"></div>
          </div>
          <div className="vision-content">
            <div className="vision-item">
              <div className="vision-icon">🌐</div>
              <h3>Mở rộng hệ thống</h3>
              <p>Mở rộng hệ thống cửa hàng toàn quốc và đẩy mạnh thương mại điện tử</p>
            </div>
            <div className="vision-item">
              <div className="vision-icon">📱</div>
              <h3>Nền tảng hiện đại</h3>
              <p>Phát triển trên các nền tảng hiện đại như TikTok Shop và các kênh thương mại điện tử khác</p>
            </div>
            <div className="vision-item">
              <div className="vision-icon">🌍</div>
              <h3>Vươn ra thế giới</h3>
              <p>Trở thành biểu tượng cà phê Việt, lan tỏa tinh hoa đất nước đến bạn bè quốc tế</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="about-section contact-section">
          <div className="section-header">
            <h2 className="section-title">Thông tin liên hệ</h2>
            <div className="title-underline"></div>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3 className="contact-title">Trụ sở chính</h3>
              <p className="contact-info">
                88 Bạch Đằng<br />
                Hải Châu, Đà Nẵng
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3 className="contact-title">Hotline tư vấn</h3>
              <p className="contact-info">
                <a href="tel:0914931123" className="contact-link">0914 931 123</a>
              </p>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="quote-section">
          <div className="quote-content">
            <p className="quote-text">
              "Hơn 30 năm – một hành trình đam mê – một tách cà phê tinh túy."
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
