import React from "react";
import "./ContactPage.css";

export default function ContactPage() {
  const contactMethods = [
    {
      icon: "📞",
      title: "Hotline",
      primary: "1900 121 314",
      secondary: "Hỗ trợ 24/7",
      link: "tel:1900121314",
      description: "Gọi ngay để được tư vấn và đặt hàng nhanh chóng",
      color: "#10b981",
    },
    {
      icon: "📧",
      title: "Email",
      primary: "deliciouscf@gmail.com",
      secondary: "Phản hồi trong 24 giờ",
      link: "mailto:deliciouscf@gmail.com",
      description: "Gửi email cho chúng tôi, chúng tôi sẽ trả lời sớm nhất",
      color: "#3b82f6",
    },
    {
      icon: "💬",
      title: "Zalo",
      primary: "0914 931 123",
      secondary: "Chat trực tiếp",
      link: "https://zalo.me/0914931123",
      description: "Nhắn tin Zalo để được hỗ trợ tức thì",
      color: "#0068ff",
    },
    {
      icon: "📍",
      title: "Địa chỉ",
      primary: "88 Bạch Đằng, Hải Châu, Đà Nẵng",
      secondary: "Giao hàng toàn quốc",
      link: null,
      description: "Chúng tôi phục vụ khách hàng trên toàn quốc",
      color: "#8b5cf6",
    },
  ];

  const services = [
    {
      icon: "🛒",
      title: "Tư vấn sản phẩm",
      description: "Được tư vấn miễn phí về các sản phẩm cà phê phù hợp với nhu cầu của bạn",
    },
    {
      icon: "📦",
      title: "Hỗ trợ đơn hàng",
      description: "Theo dõi đơn hàng, đổi trả, hoàn tiền và các vấn đề liên quan đến đơn hàng",
    },
    {
      icon: "🚚",
      title: "Giao hàng",
      description: "Tư vấn về phương thức giao hàng, thời gian và phí vận chuyển",
    },
    {
      icon: "💼",
      title: "Hợp tác kinh doanh",
      description: "Tìm hiểu về cơ hội hợp tác, đại lý, nhà phân phối và các chương trình ưu đãi",
    },
    {
      icon: "🔧",
      title: "Gia công cà phê",
      description: "Tư vấn về dịch vụ rang gia công cà phê theo yêu cầu",
    },
    {
      icon: "💰",
      title: "Thu mua cà phê",
      description: "Thông tin về dịch vụ thu mua cà phê nguyên liệu",
    },
  ];

  const workingHours = [
    { day: "Thứ 2 - Thứ 6", time: "8:00 - 20:00" },
    { day: "Thứ 7", time: "8:00 - 18:00" },
    { day: "Chủ nhật", time: "9:00 - 17:00" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: "📘",
      link: "https://facebook.com",
      color: "#1877f2",
    },
    {
      name: "Zalo",
      icon: "💬",
      link: "https://zalo.me/0914931123",
      color: "#0068ff",
    },
    {
      name: "Instagram",
      icon: "📷",
      link: "https://instagram.com",
      color: "#e4405f",
    },
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1 className="contact-hero-title">Liên hệ với chúng tôi</h1>
          <p className="contact-hero-subtitle">
            Chúng tôi luôn sẵn sàng hỗ trợ bạn. Hãy liên hệ với chúng tôi qua bất kỳ kênh nào bạn thuận tiện nhất!
          </p>
        </div>
      </div>

      <div className="contact-main">
        {/* Contact Methods */}
        <section className="contact-section">
          <div className="section-header">
            <h2 className="section-title">📞 Kênh liên hệ</h2>
            <p className="section-description">
              Chọn phương thức liên hệ phù hợp với bạn
            </p>
          </div>

          <div className="contact-methods-grid">
            {contactMethods.map((method, index) => (
              <div key={index} className="contact-method-card">
                <div className="contact-method-icon" style={{ background: `${method.color}15`, borderColor: method.color }}>
                  <span style={{ color: method.color }}>{method.icon}</span>
                </div>
                <div className="contact-method-content">
                  <h3 className="contact-method-title">{method.title}</h3>
                  {method.link ? (
                    <a
                      href={method.link}
                      className="contact-method-link"
                      target={method.link.startsWith("http") ? "_blank" : "_self"}
                      rel={method.link.startsWith("http") ? "noopener noreferrer" : ""}
                      style={{ color: method.color }}
                    >
                      {method.primary}
                    </a>
                  ) : (
                    <p className="contact-method-text">{method.primary}</p>
                  )}
                  <p className="contact-method-secondary">{method.secondary}</p>
                  <p className="contact-method-desc">{method.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section className="contact-section">
          <div className="section-header">
            <h2 className="section-title">🛠️ Dịch vụ hỗ trợ</h2>
            <p className="section-description">
              Chúng tôi hỗ trợ bạn trong mọi vấn đề
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Working Hours & Social */}
        <div className="info-grid">
          {/* Working Hours */}
          <section className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon">🕒</div>
              <h3 className="info-card-title">Giờ làm việc</h3>
            </div>
            <div className="working-hours-list">
              {workingHours.map((schedule, index) => (
                <div key={index} className="working-hours-item">
                  <span className="working-hours-day">{schedule.day}</span>
                  <span className="working-hours-time">{schedule.time}</span>
                </div>
              ))}
            </div>
            <p className="info-card-note">
              ⚠️ Hotline hỗ trợ 24/7 cho các trường hợp khẩn cấp
            </p>
          </section>

          {/* Social Media */}
          <section className="info-card">
            <div className="info-card-header">
              <div className="info-card-icon">🌐</div>
              <h3 className="info-card-title">Theo dõi chúng tôi</h3>
            </div>
            <p className="info-card-description">
              Kết nối với chúng tôi trên các mạng xã hội để cập nhật tin tức và ưu đãi mới nhất
            </p>
            <div className="social-links-grid">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-card"
                  style={{ borderColor: social.color }}
                >
                  <span className="social-link-icon" style={{ color: social.color }}>
                    {social.icon}
                  </span>
                  <span className="social-link-name">{social.name}</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* FAQ Section */}
        <section className="contact-section">
          <div className="section-header">
            <h2 className="section-title">❓ Câu hỏi thường gặp</h2>
            <p className="section-description">
              Tìm câu trả lời cho các câu hỏi phổ biến
            </p>
          </div>

          <div className="faq-grid">
            <div className="faq-item">
              <h4 className="faq-question">Làm thế nào để đặt hàng?</h4>
              <p className="faq-answer">
                Bạn có thể đặt hàng trực tiếp trên website, gọi hotline 1900 121 314, hoặc nhắn tin qua Zalo. 
                Chúng tôi sẽ xác nhận đơn hàng trong vòng 30 phút.
              </p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">Thời gian giao hàng là bao lâu?</h4>
              <p className="faq-answer">
                Tùy thuộc vào địa điểm, thời gian giao hàng từ 1-3 ngày làm việc. 
                Đối với khu vực nội thành, có thể giao trong ngày.
              </p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">Có hỗ trợ đổi trả không?</h4>
              <p className="faq-answer">
                Có, chúng tôi hỗ trợ đổi trả trong vòng 7 ngày kể từ ngày nhận hàng 
                nếu sản phẩm có lỗi hoặc không đúng mô tả.
              </p>
            </div>
            <div className="faq-item">
              <h4 className="faq-question">Có chương trình ưu đãi nào không?</h4>
              <p className="faq-answer">
                Chúng tôi thường xuyên có các chương trình khuyến mãi, mã giảm giá. 
                Theo dõi Facebook và Zalo để nhận thông tin mới nhất.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
