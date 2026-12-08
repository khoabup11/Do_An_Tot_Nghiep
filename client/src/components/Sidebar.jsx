import React from "react";
import { Link } from "react-router-dom";
import { FaCoffee, FaMugHot, FaBoxOpen, FaTools, FaSeedling, FaTractor, FaRobot, FaHeadset, FaTruck } from "react-icons/fa";
const categories = [
  ["ca-phe-nguyen-chat", "Cà phê nguyên chất", FaCoffee],
  ["ca-phe-tien-loi", "Cà phê tiện lợi", FaBoxOpen],
  ["ca-phe-truyen-thong", "Cà phê truyền thống", FaMugHot],
  ["gia-cong-ca-phe", "Gia công cà phê", FaTools],
  ["thu-mua-ca-phe", "Thu mua cà phê", FaSeedling],
  ["cho-thue-farm-trong-ca-phe", "Cho thuê Farm", FaTractor],
  ["ai-pha-ca-phe", "AI pha cà phê", FaRobot],
  ["doi-ngu-tu-van", "Tư vấn chuyên nghiệp", FaHeadset],
  ["giao-hang-nhanh", "Giao hàng nhanh", FaTruck],
];
export default function Sidebar() {
  return <section className="deli-categories" aria-label="Danh mục sản phẩm và dịch vụ">
    <div className="deli-section-heading"><span>KHÁM PHÁ DELI</span><h2>Cà phê theo cách của bạn</h2><p>Sản phẩm và dịch vụ trong cùng một không gian.</p></div>
    <div className="deli-category-grid">{categories.map(([slug, name, Icon]) => <Link key={slug} to={`/category/${slug}`} className="deli-category-card"><span className="deli-category-icon"><Icon aria-hidden="true" /></span><span>{name}</span></Link>)}</div>
  </section>;
}
