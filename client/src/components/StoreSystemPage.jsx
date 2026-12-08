import React from "react";
import "./StoreSystemPage.css";

export default function StoreSystemPage() {
  const stores = [
    {
      name: "Cửa hàng Đà Nẵng",
      address: "88 Bạch Đằng, Hải Châu, Đà Nẵng",
      phone: "0914 931 123",
      hours: "7:00 - 22:00",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
    },
    {
      name: "Cửa hàng Hà Nội",
      address: "123 Phố Cổ, Quận Hoàn Kiếm, Hà Nội",
      phone: "0914 931 123",
      hours: "7:00 - 22:00",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
    },
    {
      name: "Cửa hàng TP. Hồ Chí Minh",
      address: "456 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
      phone: "0914 931 123",
      hours: "7:00 - 22:00",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
    }
  ];

  return (
    <div className="store-system-page">
      <div className="store-hero">
        <div className="store-hero-content">
          <h1 className="store-hero-title">Hệ thống cửa hàng</h1>
          <p className="store-hero-subtitle">
            Khám phá các cửa hàng DeliCoffee trên toàn quốc
          </p>
        </div>
      </div>

      <div className="store-container">
        <section className="store-section">
          <div className="section-header">
            <h2 className="section-title">Cửa hàng của chúng tôi</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              DeliCoffee hiện có mặt tại nhiều thành phố lớn trên cả nước, 
              mang đến trải nghiệm cà phê tuyệt vời cho khách hàng.
            </p>
          </div>

          <div className="stores-grid">
            {stores.map((store, index) => (
              <div key={index} className="store-card">
                <div className="store-image">
                  <img src={store.image} alt={store.name} />
                </div>
                <div className="store-info">
                  <h3 className="store-name">{store.name}</h3>
                  <div className="store-detail">
                    <svg className="store-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>{store.address}</span>
                  </div>
                  <div className="store-detail">
                    <svg className="store-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
                  </div>
                  <div className="store-detail">
                    <svg className="store-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span>{store.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="store-section">
          <div className="section-header">
            <h2 className="section-title">Tìm cửa hàng gần bạn</h2>
            <div className="title-underline"></div>
          </div>
          <div className="store-finder">
            <p className="store-finder-text">
              Bạn có thể tìm cửa hàng DeliCoffee gần nhất bằng cách:
            </p>
            <ul className="store-finder-list">
              <li>Gọi hotline <strong>1900 121 314</strong> để được tư vấn</li>
              <li>Tìm kiếm trên Google Maps với từ khóa "DeliCoffee"</li>
              <li>Liên hệ qua Zalo: <strong>0914 931 123</strong></li>
              <li>Theo dõi Facebook để cập nhật cửa hàng mới</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

