import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function BannerSlider() {
  return (
    <div className="banner-slider deli-slider">
      <Swiper
        loop
        speed={900}
        autoplay={{ delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination, A11y]}
      >
        <SwiperSlide>
          <Link to="/category/ca-phe-nguyen-chat" className="deli-banner-link deli-full-banner">
            <img
              src="/deli/hero-deli.webp"
              alt="DeliCoffee – Cà phê nguyên chất cho mọi khoảnh khắc"
            />
          </Link>
        </SwiperSlide>

        <SwiperSlide>
          <div className="deli-editorial-slide">
            <div className="deli-slide-copy">
              <span>DELICOFFEE / BỘ SƯU TẬP</span>
              <h2>Đậm vị Việt.<br />Trọn từng khoảnh khắc.</h2>
              <p>Khám phá hương vị Robusta, Arabica và cà phê phin DeliCoffee.</p>
              <Link to="/category/ca-phe-truyen-thong" className="deli-cta">
                Khám phá sản phẩm →
              </Link>
            </div>
            <img src="/deli/collection-deli.webp" alt="Bộ bao bì cà phê DeliCoffee minh họa" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <Link to="/category/cho-thue-farm-trong-ca-phe" className="deli-banner-link deli-full-banner">
            <img
              src="/deli/farm-deli.webp"
              alt="DeliCoffee – Từ nông trại đến tách cà phê"
            />
          </Link>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
