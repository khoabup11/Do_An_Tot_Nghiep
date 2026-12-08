import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaMapMarkerAlt, FaMoneyBillWave, FaPaypal, FaPhoneAlt } from "react-icons/fa";
import { SiZalo } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column footer-column-about">
          <div className="footer-logo-wrapper">
            <Link to="/">
              <img src="/deli/logo.svg" alt="DeliCoffee" className="footer-logo" />
            </Link>
          </div>
          <h3 className="company-name">Công ty TNHH Cà phê DeliCoffee</h3>

          <div className="footer-info-stack">
            <p className="footer-address footer-icon-line">
              <FaMapMarkerAlt className="footer-icon" />
              <span>88 Bạch Đằng, Hải Châu, Đà Nẵng</span>
            </p>
            <p className="footer-icon-line">
              <FaEnvelope className="footer-icon" />
              <a className="footer-link" href="mailto:deliciouscf@gmail.com">
                deliciouscf@gmail.com
              </a>
            </p>
            <p className="footer-icon-line">
              <SiZalo className="footer-icon" />
              <a
                className="footer-link"
                href="https://zalo.me/0914931123"
                target="_blank"
                rel="noopener noreferrer"
              >
                Zalo: 0914 931 123
              </a>
            </p>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">Về chúng tôi</h4>
          <ul className="footer-links">
            <li><Link to="/ve-DeliCoffee" className="footer-link">Về DeliCoffee</Link></li>
            <li><Link to="/he-thong-cua-hang" className="footer-link">Hệ thống cửa hàng</Link></li>
            <li><Link to="/cong-bo-san-pham" className="footer-link">Công bố sản phẩm</Link></li>
            <li><Link to="/chinh-sach-affiliate" className="footer-link">Chính sách Affiliate</Link></li>
            <li><Link to="/catalogue" className="footer-link">Catalogue</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-title">Quy định & chính sách</h4>
          <ul className="footer-links">
            <li><Link to="/dat-hang-thanh-toan" className="footer-link">Đặt hàng & Thanh toán</Link></li>
            <li><Link to="/chinh-sach-van-chuyen" className="footer-link">Chính sách vận chuyển</Link></li>
            <li><Link to="/chinh-sach-bao-hanh-doi-tra" className="footer-link">Chính sách bảo hành, đổi trả</Link></li>
            <li><Link to="/dieu-khoan-su-dung" className="footer-link">Điều khoản sử dụng</Link></li>
            <li><Link to="/chinh-sach-bao-mat" className="footer-link">Chính sách bảo mật</Link></li>
            <li><Link to="/huong-dan-thanh-toan-momo" className="footer-link">Hướng dẫn MoMo (đang hoàn thiện)</Link></li>
          </ul>
        </div>

        <div className="footer-column footer-column-contact">
          <div className="footer-contact-section">
            <h4 className="footer-title">Liên hệ</h4>

            <div className="footer-contact-item">
              <FaPhoneAlt className="footer-icon" />
              <div>
                <p className="footer-contact-label">Tư vấn mua hàng sỉ & lẻ</p>
                <a href="tel:0914931123" className="footer-phone">0914 931 123</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <FaPhoneAlt className="footer-icon" />
              <div>
                <p className="footer-contact-label">Tư vấn gia công, phân phối</p>
                <a href="tel:0914931123" className="footer-phone">0914 931 123</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <FaPhoneAlt className="footer-icon" />
              <div>
                <p className="footer-contact-label">Hotline</p>
                <a href="tel:1900121314" className="footer-phone footer-phone-hotline">1900 121 314</a>
              </div>
            </div>
          </div>

          <div className="footer-payment-section">
            <h4 className="footer-title">Phương thức thanh toán</h4>
            <div className="payment-methods">
              <span className="payment-method-item"><FaMoneyBillWave /> COD</span>
              <span className="payment-method-item"><FaPaypal /> PayPal</span>
              <span className="payment-method-item payment-method-item-momo">MoMo · Đang hoàn thiện</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="footer-copyright">© 2026 DeliCoffee. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
