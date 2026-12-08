import React from "react";
import "./ProductAnnouncementPage.css";

export default function ProductAnnouncementPage() {
  const certifications = [
    {
      name: "FSSC 22000",
      description: "Hệ thống quản lý an toàn thực phẩm quốc tế",
      icon: "🏆"
    },
    {
      name: "HALAL",
      description: "Chứng nhận thực phẩm Halal cho thị trường Hồi giáo",
      icon: "☪️"
    },
    {
      name: "GMP",
      description: "Thực hành sản xuất tốt (Good Manufacturing Practice)",
      icon: "✅"
    },
    {
      name: "HVNCLC",
      description: "Hệ thống quản lý chất lượng theo tiêu chuẩn Việt Nam",
      icon: "🇻🇳"
    }
  ];

  const productCategories = [
    {
      name: "Cà Phê Nguyên Chất",
      description: "Cà phê rang xay nguyên chất, không pha trộn",
      standards: ["100% Arabica/Robusta", "Rang xay theo công nghệ hiện đại", "Đóng gói chân không"]
    },
    {
      name: "Cà Phê Truyền Thống",
      description: "Cà phê pha trộn theo công thức truyền thống Việt Nam",
      standards: ["Tỷ lệ pha trộn tối ưu", "Hương vị đậm đà", "Phù hợp khẩu vị Việt"]
    },
    {
      name: "Cà Phê Tiện Lợi",
      description: "Cà phê hòa tan, cà phê túi lọc tiện lợi",
      standards: ["Hòa tan nhanh", "Giữ nguyên hương vị", "Tiện lợi mọi lúc mọi nơi"]
    }
  ];

  return (
    <div className="product-announcement-page">
      <div className="announcement-hero">
        <div className="announcement-hero-content">
          <h1 className="announcement-hero-title">Công bố sản phẩm</h1>
          <p className="announcement-hero-subtitle">
            Thông tin công bố về chất lượng và tiêu chuẩn sản phẩm DeliCoffee
          </p>
        </div>
      </div>

      <div className="announcement-container">
        <section className="announcement-section">
          <div className="section-header">
            <h2 className="section-title">Tiêu chuẩn chất lượng tham khảo</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              Các tiêu chuẩn dưới đây là thông tin tham khảo, không phải xác nhận DeliCoffee đã được cấp chứng nhận.
            </p>
          </div>

          <img className="deli-quality-document" src="/deli/quality.svg" alt="Hồ sơ chất lượng minh họa, không phải chứng nhận chính thức" />
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="certification-icon">{cert.icon}</div>
                <h3 className="certification-name">{cert.name}</h3>
                <p className="certification-description">{cert.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="announcement-section">
          <div className="section-header">
            <h2 className="section-title">Tiêu chuẩn sản phẩm</h2>
            <div className="title-underline"></div>
          </div>

          <div className="categories-list">
            {productCategories.map((category, index) => (
              <div key={index} className="category-card">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <ul className="standards-list">
                  {category.standards.map((standard, stdIndex) => (
                    <li key={stdIndex} className="standard-item">
                      <span className="standard-check">✓</span>
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="announcement-section">
          <div className="section-header">
            <h2 className="section-title">Thông tin dinh dưỡng</h2>
            <div className="title-underline"></div>
          </div>

          <div className="nutrition-info">
            <div className="nutrition-card">
              <h3 className="nutrition-title">Thành phần chính</h3>
              <ul className="nutrition-list">
                <li>100% hạt cà phê rang xay</li>
                <li>Không chứa chất bảo quản</li>
                <li>Không chứa phẩm màu nhân tạo</li>
                <li>Không chứa hương liệu tổng hợp</li>
              </ul>
            </div>
            <div className="nutrition-card">
              <h3 className="nutrition-title">Hướng dẫn sử dụng</h3>
              <ul className="nutrition-list">
                <li>Bảo quản nơi khô ráo, thoáng mát</li>
                <li>Tránh ánh sáng trực tiếp</li>
                <li>Sử dụng trong vòng 12 tháng kể từ ngày sản xuất</li>
                <li>Đóng kín sau khi sử dụng</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="announcement-section">
          <div className="section-header">
            <h2 className="section-title">Cam kết chất lượng</h2>
            <div className="title-underline"></div>
          </div>

          <div className="commitment-box">
            <p className="commitment-text">
              DeliCoffee cam kết cung cấp sản phẩm cà phê chất lượng cao, đảm bảo an toàn vệ sinh thực phẩm, 
              tuân thủ đầy đủ các quy định của pháp luật Việt Nam về công bố sản phẩm. Mọi sản phẩm đều được 
              kiểm tra nghiêm ngặt trước khi đến tay khách hàng.
            </p>
            <div className="commitment-contact">
              <p>Mọi thắc mắc về sản phẩm, vui lòng liên hệ:</p>
              <a href="tel:1900121314" className="commitment-link">📞 Hotline: 1900 121 314</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

