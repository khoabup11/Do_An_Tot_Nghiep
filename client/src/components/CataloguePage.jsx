import React from "react";
import { Link } from "react-router-dom";
import "./CataloguePage.css";

export default function CataloguePage() {
  const categories = [
    {
      name: "Cà Phê Nguyên Chất",
      slug: "ca-phe-nguyen-chat",
      description: "Cà phê rang xay nguyên chất, không pha trộn",
      image: "/deli/robusta.svg"
    },
    {
      name: "Cà Phê Truyền Thống",
      slug: "ca-phe-truyen-thong",
      description: "Cà phê pha trộn theo công thức truyền thống Việt Nam",
      image: "/deli/phin.svg"
    },
    {
      name: "Cà Phê Tiện Lợi",
      slug: "ca-phe-tien-loi",
      description: "Cà phê hòa tan, túi lọc tiện lợi",
      image: "/deli/instant.svg"
    }
  ];

  return (
    <div className="catalogue-page">
      <div className="catalogue-hero">
        <div className="catalogue-hero-content">
          <h1 className="catalogue-hero-title">Catalogue Sản Phẩm</h1>
          <p className="catalogue-hero-subtitle">
            Khám phá bộ sưu tập sản phẩm cà phê đa dạng của DeliCoffee
          </p>
        </div>
      </div>

      <div className="catalogue-container">
        <section className="catalogue-section">
          <div className="section-header">
            <h2 className="section-title">Danh mục sản phẩm</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              DeliCoffee cung cấp đa dạng các loại cà phê chất lượng cao, 
              phù hợp với mọi nhu cầu và sở thích của khách hàng.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link 
                key={index} 
                to={`/category/${category.slug}`}
                className="category-card-link"
              >
                <div className="category-card">
                  <div className="category-image">
                    <img src={category.image} alt={category.name} />
                  </div>
                  <div className="category-info">
                    <h3 className="category-name">{category.name}</h3>
                    <p className="category-description">{category.description}</p>
                    <span className="category-link">Xem sản phẩm →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="catalogue-section">
          <div className="section-header">
            <h2 className="section-title">Tải Catalogue PDF</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              Tải xuống catalogue đầy đủ với hình ảnh và thông tin chi tiết về tất cả sản phẩm
            </p>
          </div>

          <div className="download-section">
            <div className="download-card">
              <div className="download-icon">📄</div>
              <h3 className="download-title">Catalogue 2025</h3>
              <p className="download-description">
                Catalogue đầy đủ với hình ảnh, thông tin sản phẩm và bảng giá
              </p>
              <a 
                href="#" 
                className="download-button"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Tính năng tải catalogue sẽ sớm được cập nhật. Vui lòng liên hệ hotline 1900 121 314 để nhận catalogue.");
                }}
              >
                📥 Tải Catalogue PDF
              </a>
            </div>
          </div>
        </section>

        <section className="catalogue-section">
          <div className="section-header">
            <h2 className="section-title">Thông tin liên hệ</h2>
            <div className="title-underline"></div>
          </div>

          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3 className="contact-title">Hotline</h3>
              <a href="tel:0914931123" className="contact-link">0914 931 123</a>
              <p className="contact-note">Hỗ trợ 24/7</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3 className="contact-title">Email</h3>
              <a href="mailto:deliciouscf@gmail.com" className="contact-link">deliciouscf@gmail.com</a>
              <p className="contact-note">Phản hồi trong 24h</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">💬</div>
              <h3 className="contact-title">Zalo</h3>
              <a href="https://zalo.me/0914931123" className="contact-link" target="_blank" rel="noopener noreferrer">0914 931 123</a>
              <p className="contact-note">Chat trực tiếp</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

