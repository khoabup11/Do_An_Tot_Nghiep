import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState, useRef } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./CheckoutPage.css";

// ⚙️ Cấu hình icon marker Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [method, setMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [position, setPosition] = useState(null);
  const [info, setInfo] = useState({
    fullName: "",
    phone: "",
    address: "",
    note: "",
  });
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [validatingPromo, setValidatingPromo] = useState(false);
  const [suggestedPromoCodes, setSuggestedPromoCodes] = useState([]);
  const [loadingPromoCodes, setLoadingPromoCodes] = useState(false);
  const [showPromoSuggestions, setShowPromoSuggestions] = useState(false);
  const promoSectionRef = useRef(null);

  const navigate = useNavigate();

  // Lấy user & cart
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    const uid = userData?.id || "guest";
    setUser(userData);
    const storedCart = JSON.parse(localStorage.getItem(`cart_${uid}`)) || [];
    setCart(storedCart);

    // Tự động điền thông tin từ user đã đăng ký
    if (userData) {
      setInfo((prev) => ({
        ...prev,
        fullName: userData.name || prev.fullName,
        phone: userData.phone || prev.phone,
      }));
    }

    // Kiểm tra payment return callback
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get("status");
    const paymentMethod = urlParams.get("paymentMethod") || urlParams.get("method") || "momo";
    const orderId = urlParams.get("orderId") || urlParams.get("txnRef");
    const amount = urlParams.get("amount");

    if (status === "success" && orderId) {
      const paymentNames = {
        paypal: "PayPal",
        momo: "MoMo"
      };
      const paymentName = paymentNames[paymentMethod] || "thanh toán";
      alert(`✅ Thanh toán ${paymentName} thành công! Đơn hàng của bạn đã được xác nhận.`);
      localStorage.removeItem(`cart_${uid}`);
      window.history.replaceState({}, document.title, "/checkout");
      navigate("/");
    } else if (status === "cancelled") {
      alert("⚠️ Bạn đã hủy thanh toán PayPal.");
      window.history.replaceState({}, document.title, "/checkout");
    } else if (status === "error") {
      const errorCode = urlParams.get("code");
      const paymentNames = {
        paypal: "PayPal",
        momo: "MoMo"
      };
      const paymentName = paymentNames[paymentMethod] || "thanh toán";
      alert(`❌ Thanh toán ${paymentName} thất bại! Mã lỗi: ${errorCode || "unknown"}`);
      window.history.replaceState({}, document.title, "/checkout");
    }
  }, [navigate]);

  // Tổng tiền
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Tính phí ship: 35k toàn quốc, free cho đơn hàng trên 500k
  const SHIPPING_FEE = 35000;
  const FREE_SHIPPING_THRESHOLD = 500000;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  // Tổng tiền sau khi áp dụng mã khuyến mãi và phí ship
  const totalPrice = Math.max(0, subtotal - discountAmount + shippingFee);

  // Load danh sách mã khuyến mãi gợi ý
  useEffect(() => {
    const fetchSuggestedPromoCodes = async () => {
      if (subtotal === 0) {
        setSuggestedPromoCodes([]);
        return;
      }

      setLoadingPromoCodes(true);
      try {
        const res = await api.get("/promo-code/active");
        const allPromoCodes = Array.isArray(res.data) ? res.data : [];

        // Lọc mã khuyến mãi phù hợp với đơn hàng hiện tại
        const userData = JSON.parse(localStorage.getItem("user"));
        const userId = userData?.id || null;

        const now = new Date();
        const suitablePromos = allPromoCodes
          .filter((promo) => {
            // Kiểm tra ngày hết hạn
            const startDate = new Date(promo.startDate);
            const endDate = new Date(promo.endDate);
            if (now < startDate || now > endDate) return false;

            // Kiểm tra số lần sử dụng
            if (promo.usageLimit && promo.usedCount >= promo.usageLimit) return false;

            // Kiểm tra đơn hàng tối thiểu
            if (subtotal < promo.minOrderAmount) return false;

            // Kiểm tra user có được phép sử dụng không
            if (promo.applicableUsers && promo.applicableUsers.length > 0) {
              if (!userId || !promo.applicableUsers.includes(userId)) return false;
            }

            return true;
          })
          .map((promo) => {
            // Tính discount amount để sắp xếp
            let calculatedDiscount = 0;
            if (promo.discountType === "percentage") {
              calculatedDiscount = (subtotal * promo.discountValue) / 100;
              if (promo.maxDiscountAmount && calculatedDiscount > promo.maxDiscountAmount) {
                calculatedDiscount = promo.maxDiscountAmount;
              }
            } else {
              calculatedDiscount = promo.discountValue;
            }
            if (calculatedDiscount > subtotal) calculatedDiscount = subtotal;

            return {
              ...promo,
              calculatedDiscount,
            };
          })
          .sort((a, b) => b.calculatedDiscount - a.calculatedDiscount) // Sắp xếp theo discount giảm dần
          .slice(0, 5); // Lấy tối đa 5 mã

        setSuggestedPromoCodes(suitablePromos);
      } catch (err) {
        console.error("❌ Lỗi khi tải mã khuyến mãi:", err);
        setSuggestedPromoCodes([]);
      } finally {
        setLoadingPromoCodes(false);
      }
    };

    fetchSuggestedPromoCodes();
  }, [subtotal]);

  // Đóng gợi ý khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (promoSectionRef.current && !promoSectionRef.current.contains(event.target)) {
        setShowPromoSuggestions(false);
      }
    };

    if (showPromoSuggestions) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPromoSuggestions]);

  // Validate và áp dụng mã khuyến mãi
  const handleApplyPromoCode = async (codeToApply = null) => {
    const code = codeToApply || promoCode.trim();
    if (!code) {
      alert("⚠️ Vui lòng nhập mã khuyến mãi!");
      return;
    }

    setValidatingPromo(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const res = await api.post("/promo-code/validate", {
        code: code.toUpperCase().trim(),
        totalAmount: subtotal,
        userId: userData?.id || null,
      });

      if (res.data.success) {
        setAppliedPromo(res.data.promoCode);
        setDiscountAmount(res.data.discountAmount);
        setPromoCode(code.toUpperCase().trim());
        setShowPromoSuggestions(false);
        alert(`✅ Áp dụng mã khuyến mãi thành công! Giảm ${res.data.discountAmount.toLocaleString('vi-VN')}₫`);
      } else {
        alert(`❌ ${res.data.message}`);
      }
    } catch (err) {
      const errorMsg = err?.response?.data?.message || "Lỗi khi xác thực mã khuyến mãi";
      alert(`❌ ${errorMsg}`);
      setAppliedPromo(null);
      setDiscountAmount(0);
    } finally {
      setValidatingPromo(false);
    }
  };

  // Click vào mã khuyến mãi gợi ý
  const handleSelectSuggestedPromo = (promo) => {
    setPromoCode(promo.code);
    handleApplyPromoCode(promo.code);
  };

  // Xóa mã khuyến mãi
  const handleRemovePromoCode = () => {
    setPromoCode("");
    setAppliedPromo(null);
    setDiscountAmount(0);
  };

  // Format địa chỉ từ response Nominatim - Hiển thị đầy đủ đường và thành phố
  const formatAddress = (data) => {
    if (!data) {
      return "";
    }

    // Ưu tiên dùng display_name vì nó thường đầy đủ và chính xác hơn
    const displayName = data.display_name || "";
    if (displayName) {
      // Parse display_name - format thường: "số nhà, đường, phường, quận, thành phố, quốc gia"
      const nameParts = displayName.split(",").map(s => s.trim()).filter(s => s && s.length > 0);

      // Lọc bỏ quốc gia nếu là Việt Nam
      const filteredParts = nameParts.filter(part => {
        const lowerPart = part.toLowerCase();
        return !lowerPart.includes("việt nam") &&
          !lowerPart.includes("vietnam") &&
          !lowerPart.includes("viet nam") &&
          part.length > 0;
      });

      // Nếu có đủ phần (ít nhất 2 phần), trả về tất cả trừ quốc gia
      if (filteredParts.length >= 2) {
        return filteredParts.join(", ");
      }

      // Nếu chỉ có 1 phần, vẫn trả về
      if (filteredParts.length > 0) {
        return filteredParts.join(", ");
      }
    }

    // Fallback: dùng address object nếu display_name không có
    const addr = data.address || {};
    const parts = [];

    // Số nhà
    if (addr.house_number) {
      parts.push(`Số ${addr.house_number}`);
    }

    // Đường/Phố - Ưu tiên các trường phổ biến
    const streetName = addr.road || addr.street || addr.pedestrian || addr.path || addr.footway || addr.residential;
    if (streetName) {
      parts.push(streetName);
    }

    // Phường/Xã/Thị trấn
    const wardName = addr.suburb || addr.village || addr.hamlet || addr.neighbourhood || addr.quarter || addr.ward;
    if (wardName) {
      parts.push(wardName);
    }

    // Quận/Huyện
    const districtName = addr.city_district || addr.district || addr.county || addr.municipality;
    if (districtName) {
      parts.push(districtName);
    }

    // Thành phố/Tỉnh - Ưu tiên các trường theo thứ tự
    const cityName = addr.city || addr.town || addr.state_district || addr.state || addr.province || addr.region;
    if (cityName) {
      parts.push(cityName);
    }

    // Trả về parts nếu có
    if (parts.length > 0) {
      return parts.join(", ");
    }

    // Cuối cùng, trả về display_name gốc nếu không có gì khác
    return displayName || "";
  };

  // Lấy vị trí tự động
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("❌ Trình duyệt không hỗ trợ định vị!");
      return;
    }

    setLocating(true);

    // Cấu hình geolocation với timeout và độ chính xác cao hơn
    const geoOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);

          // Thử lấy địa chỉ với delay để tránh rate limit
          await new Promise(resolve => setTimeout(resolve, 500));

          // Sử dụng zoom cao hơn và thêm các tham số để lấy địa chỉ đầy đủ
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1&zoom=18&accept-language=vi&extratags=1&namedetails=1&addressdetails=1`,
            {
              headers: {
                "User-Agent": "DeliCoffeeApp/1.0 (deliciouscf@gmail.com)",
                Accept: "application/json",
              },
            }
          );

          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }

          const data = await res.json();

          if (data.error) {
            throw new Error(data.error);
          }

          // Format địa chỉ tốt hơn
          const formattedAddress = formatAddress(data);

          if (!formattedAddress || formattedAddress.trim() === "") {
            throw new Error("Không thể lấy địa chỉ từ vị trí này");
          }

          setInfo((prev) => ({ ...prev, address: formattedAddress }));
          // Hiển thị đầy đủ địa chỉ trong alert
          alert(`✅ Đã cập nhật địa chỉ:\n${formattedAddress}`);
        } catch (err) {
          console.error("❌ Error getting address:", err);
          const errorMsg = err.message || "Không thể lấy địa chỉ tự động";
          alert(`❌ ${errorMsg}. Vui lòng nhập địa chỉ thủ công.`);
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        console.error("❌ Geolocation error:", err);
        let errorMsg = "⚠️ Không thể truy cập vị trí.";

        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMsg = "⚠️ Bạn đã từ chối quyền truy cập vị trí. Vui lòng cho phép trong cài đặt trình duyệt.";
            break;
          case err.POSITION_UNAVAILABLE:
            errorMsg = "⚠️ Vị trí không khả dụng. Vui lòng kiểm tra GPS.";
            break;
          case err.TIMEOUT:
            errorMsg = "⚠️ Hết thời gian chờ. Vui lòng thử lại.";
            break;
          default:
            errorMsg = "⚠️ Lỗi không xác định. Vui lòng nhập địa chỉ thủ công.";
            break;
        }

        alert(errorMsg);
        setLocating(false);
      },
      geoOptions
    );
  };

  // Xử lý thanh toán
  const handleCheckout = async () => {
    if (!info.fullName || !info.phone || !info.address) {
      alert("⚠️ Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    // Validate số điện thoại phải đúng 10 số
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(info.phone)) {
      alert("⚠️ Số điện thoại phải có đúng 10 chữ số!");
      return;
    }

    if (!cart.length) {
      alert("🛒 Giỏ hàng trống!");
      return;
    }

    // Tạo đơn hàng trước khi thanh toán
    let orderId = null;
    try {
      const orderRes = await api.post("/orders", {
        userId: user?.id || "guest",
        items: cart,
        info,
        totalPrice,
        method,
        promoCode: appliedPromo?.code || null,
        discountAmount,
        shippingFee,
        subtotal,
      });
      orderId = orderRes.data?.order?._id;
      console.log("✅ Order created:", orderId);
    } catch (err) {
      console.error("❌ Error creating order:", err);
      alert("❌ Lỗi khi tạo đơn hàng! Vui lòng thử lại.");
      return;
    }

    // Tăng số lần sử dụng mã khuyến mãi nếu có
    if (appliedPromo) {
      try {
        await api.post("/promo-code/increment-usage", {
          code: appliedPromo.code,
        });
      } catch (err) {
        console.error("❌ Error incrementing promo code usage:", err);
      }
    }

    // COD
    if (method === "cod") {
      alert("✅ Đặt hàng thành công! Cảm ơn bạn ❤️");
      localStorage.removeItem(`cart_${user?.id || "guest"}`);
      navigate("/");
      return;
    }

    // PayPal - Tích hợp API PayPal
    if (method === "paypal") {
      try {
        setLoading(true);
        console.log("[Checkout] Creating PayPal payment for amount:", totalPrice);

        // Validate orderId
        if (!orderId) {
          alert("❌ Lỗi: Không có orderId. Vui lòng thử lại.");
          setLoading(false);
          return;
        }

        const payload = {
          amount: totalPrice,
          orderInfo: `Thanh toan don hang - ${user?.name || "Guest"} - ${String(orderId).slice(-8).toUpperCase()}`,
          orderId: orderId,
        };

        console.log("[Checkout] Calling /api/payment/paypal/create with payload:", payload);
        const res = await api.post("/payment/paypal/create", payload);
        const payUrl = res.data?.payUrl;

        console.log("[Checkout] PayPal response:", res.data);

        if (!payUrl) {
          alert("❌ Không thể tạo link thanh toán PayPal! Vui lòng thử lại.");
          setLoading(false);
          return;
        }

        // Redirect đến trang thanh toán PayPal
        console.log("[Checkout] Redirecting to PayPal payment URL:", payUrl);
        window.location.href = payUrl;
      } catch (err) {
        console.error("[Checkout] PayPal create payment error:", {
          message: err.message,
          responseStatus: err.response?.status,
          responseData: err.response?.data,
        });
        alert(`❌ Lỗi khi tạo thanh toán PayPal: ${err?.response?.data?.message || err.message}`);
        setLoading(false);
      }
      return;
    }

    // MoMo - Tích hợp API MoMo
    if (method === "momo") {
      try {
        setLoading(true);
        console.log("[Checkout] Creating MoMo payment for amount:", totalPrice);

        const payload = {
          amount: totalPrice,
          orderInfo: `Thanh toan don hang - ${user?.name || "Guest"} - ${orderId?.slice(-8).toUpperCase()}`,
          orderId: orderId, // Sử dụng orderId đã tạo
        };

        console.log("[Checkout] Calling /api/payment/momo/create with payload:", payload);
        const res = await api.post("/payment/momo/create", payload);
        const payUrl = res.data?.payUrl;

        console.log("[Checkout] MoMo response:", res.data);

        if (!payUrl) {
          alert("❌ Không thể tạo link thanh toán MoMo! Vui lòng thử lại.");
          setLoading(false);
          return;
        }

        // Redirect đến trang thanh toán MoMo (có QR code)
        console.log("[Checkout] Redirecting to MoMo payment URL:", payUrl);
        window.location.href = payUrl;
      } catch (err) {
        console.error("[Checkout] create payment error:", {
          message: err.message,
          responseStatus: err.response?.status,
          responseData: err.response?.data,
        });
        alert(`❌ Lỗi khi tạo thanh toán: ${err?.response?.data?.message || err.message}`);
      } finally {
        setLoading(false);
      }
      return;
    }
  };

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">💳 Thanh toán</h2>

      <div className="checkout-container">
        {/* Thông tin giao hàng */}
        <div className="shipping-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 className="section-header">🧾 Thông tin giao hàng</h3>
            {user && (user.name || user.phone) && (
              <button
                type="button"
                onClick={() => {
                  setInfo((prev) => ({
                    ...prev,
                    fullName: user.name || prev.fullName,
                    phone: user.phone ? user.phone.replace(/\D/g, '').slice(0, 10) : prev.phone,
                  }));
                }}
                className="fill-user-info-btn"
                title="Điền thông tin từ tài khoản"
              >
                📋 Điền từ tài khoản
              </button>
            )}
          </div>
          <InputField
            label="Họ và tên"
            value={info.fullName}
            onChange={(v) => setInfo({ ...info, fullName: v })}
            placeholder={user?.name ? `Gợi ý: ${user.name}` : "Nhập họ và tên"}
          />
          <InputField
            label="Số điện thoại"
            value={info.phone}
            onChange={(v) => {
              // Chỉ cho phép số và giới hạn 10 ký tự
              const numbersOnly = v.replace(/\D/g, '').slice(0, 10);
              setInfo({ ...info, phone: numbersOnly });
            }}
            type="tel"
            pattern="[0-9]{10}"
            placeholder={user?.phone ? `Gợi ý: ${user.phone.replace(/\D/g, '').slice(0, 10)}` : "Nhập đúng định dạng số điện thoại"}
            maxLength={10}
          />

          {/* Địa chỉ */}
          <div className="checkout-input-group">
            <label className="checkout-label">Địa chỉ giao hàng</label>
            <div className="address-input-wrapper">
              <input
                type="text"
                value={info.address}
                onChange={(e) => setInfo({ ...info, address: e.target.value })}
                className="checkout-input address-input"
                placeholder="Nhập hoặc bấm 📍 để tự động lấy"
              />
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={locating}
                className="location-btn"
              >
                {locating ? "⏳" : "📍"}
              </button>
            </div>

            {position && (
              <div className="checkout-map-container">
                <MapContainer
                  center={position}
                  zoom={17}
                  scrollWheelZoom={false}
                  className="checkout-map"
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                  />
                  <Marker position={position}>
                    <Popup>🏠 Vị trí giao hàng của bạn</Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}
          </div>

          <InputField label="Ghi chú (tuỳ chọn)" value={info.note} onChange={(v) => setInfo({ ...info, note: v })} textarea />

          {/* Mã khuyến mãi */}
          <div className="promo-section" ref={promoSectionRef}>
            <label className="checkout-label">
              🎁 Mã khuyến mãi
            </label>
            {appliedPromo ? (
              <div className="promo-applied">
                <div className="promo-applied-info">
                  <div className="promo-applied-code">
                    ✅ {appliedPromo.code} - {appliedPromo.description || "Đã áp dụng"}
                  </div>
                  <div className="promo-applied-discount">
                    Giảm {discountAmount.toLocaleString('vi-VN')}₫
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemovePromoCode}
                  className="promo-remove-btn"
                >
                  ✕ Xóa
                </button>
              </div>
            ) : (
              <>
                <div className="promo-input-wrapper">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value.toUpperCase());
                      setShowPromoSuggestions(true);
                    }}
                    onFocus={() => setShowPromoSuggestions(true)}
                    placeholder="Nhập mã khuyến mãi"
                    className="checkout-input promo-input"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleApplyPromoCode();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromoCode()}
                    disabled={validatingPromo || !promoCode.trim()}
                    className="promo-apply-btn"
                  >
                    {validatingPromo ? "⏳" : "Áp dụng"}
                  </button>
                </div>

                {/* Gợi ý mã khuyến mãi */}
                {showPromoSuggestions && suggestedPromoCodes.length > 0 && (
                  <div className="promo-suggestions">
                    <div className="promo-suggestions-header">
                      <span className="promo-suggestions-title">💡 Mã khuyến mãi phù hợp với đơn hàng của bạn:</span>
                      <button
                        type="button"
                        className="promo-suggestions-close"
                        onClick={() => setShowPromoSuggestions(false)}
                      >
                        ✕
                      </button>
                    </div>
                    <div className="promo-suggestions-list">
                      {suggestedPromoCodes.map((promo) => (
                        <div
                          key={promo._id}
                          className="promo-suggestion-card"
                          onClick={() => handleSelectSuggestedPromo(promo)}
                        >
                          <div className="promo-suggestion-header">
                            <span className="promo-suggestion-code">{promo.code}</span>
                            <span className="promo-suggestion-discount">
                              Giảm {promo.calculatedDiscount.toLocaleString('vi-VN')}₫
                            </span>
                          </div>
                          <div className="promo-suggestion-details">
                            <div className="promo-suggestion-condition">
                              {promo.discountType === "percentage" ? (
                                <span>Giảm {promo.discountValue}%</span>
                              ) : (
                                <span>Giảm {promo.discountValue.toLocaleString('vi-VN')}₫</span>
                              )}
                              {promo.maxDiscountAmount && promo.discountType === "percentage" && (
                                <span> (tối đa {promo.maxDiscountAmount.toLocaleString('vi-VN')}₫)</span>
                              )}
                            </div>
                            <div className="promo-suggestion-requirements">
                              <span>📋 Đơn hàng từ {promo.minOrderAmount.toLocaleString('vi-VN')}₫</span>
                              {promo.usageLimit && (
                                <span> • Còn {promo.usageLimit - promo.usedCount} lượt</span>
                              )}
                            </div>
                            {promo.description && (
                              <div className="promo-suggestion-description">{promo.description}</div>
                            )}
                            <div className="promo-suggestion-date">
                              HSD: {new Date(promo.endDate).toLocaleDateString('vi-VN')}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="promo-suggestion-apply-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectSuggestedPromo(promo);
                            }}
                          >
                            Áp dụng ngay
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hiển thị thông báo nếu không có mã phù hợp */}
                {showPromoSuggestions && !loadingPromoCodes && suggestedPromoCodes.length === 0 && subtotal > 0 && (
                  <div className="promo-no-suggestions">
                    <span>💡 Hiện chưa có mã khuyến mãi phù hợp với đơn hàng của bạn.</span>
                    {subtotal < 100000 && (
                      <span> Mua thêm {(100000 - subtotal).toLocaleString('vi-VN')}₫ để có thể sử dụng nhiều mã khuyến mãi hơn!</span>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <h3 className="payment-method-section">💰 Phương thức thanh toán</h3>
          <div>
            {[
              { id: "cod", label: "Thanh toán khi nhận hàng (COD)" },
              { id: "paypal", label: "Thanh toán qua PayPal" },
              { id: "momo", label: "Thanh toán qua ví MoMo (Đang hoàn thiện)", disabled: true },
            ].map((opt) => (
              <label key={opt.id} className="payment-option">
                <input
                  type="radio"
                  name="method"
                  value={opt.id}
                  checked={method === opt.id}              
                  disabled={opt.disabled}
                  onChange={(e) => setMethod(e.target.value)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
            title={cart.length === 0 ? "Giỏ hàng đang trống!" : ""}
            className="checkout-submit-btn"
          >
            {loading ? "Đang xử lý..." : "Xác nhận thanh toán"}
          </button>
        </div>

        {/* Order summary */}
        <OrderSummary
          cart={cart}
          subtotal={subtotal}
          discountAmount={discountAmount}
          shippingFee={shippingFee}
          totalPrice={totalPrice}
          appliedPromo={appliedPromo}
        />
      </div>
    </div>
  );
}

// ----- OrderSummary -----
function OrderSummary({ cart, subtotal, discountAmount, shippingFee, totalPrice, appliedPromo }) {
  const FREE_SHIPPING_THRESHOLD = 500000;
  const remainingForFreeShip = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="order-summary">
      <h3 className="order-summary-title">🛍 Sản phẩm của bạn</h3>
      <div className="order-items-list">
        {cart.map((item) => (
          <div key={item.id} className="order-item">
            <div className="order-item-info">
              <img src={productImage(item.image, item.name)} onError={(e) => productImageError(e, item.name)} alt={item.name} className="order-item-image" />
              <div className="order-item-details">
                <div className="order-item-name">{item.name}</div>
                <div className="order-item-quantity">SL: {item.quantity}</div>
              </div>
            </div>
            <div className="order-item-price">
              {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
            </div>
          </div>
        ))}
      </div>

      {/* Tóm tắt thanh toán */}
      <div className="summary-totals">
        <div className="summary-row">
          <span>Tạm tính:</span>
          <span>{subtotal.toLocaleString('vi-VN')} ₫</span>
        </div>

        {appliedPromo && discountAmount > 0 && (
          <div className="summary-row discount">
            <span>Giảm giá ({appliedPromo.code}):</span>
            <span>-{discountAmount.toLocaleString('vi-VN')} ₫</span>
          </div>
        )}

        <div className={`summary-row shipping ${shippingFee === 0 ? 'free' : ''}`}>
          <span>Phí vận chuyển:</span>
          <span>
            {shippingFee === 0 ? (
              <span>🆓 Miễn phí</span>
            ) : (
              <span>{shippingFee.toLocaleString('vi-VN')} ₫</span>
            )}
          </span>
        </div>

        {shippingFee > 0 && remainingForFreeShip > 0 && (
          <div className="free-shipping-hint">
            💡 Mua thêm {remainingForFreeShip.toLocaleString('vi-VN')} ₫ để được miễn phí ship!
          </div>
        )}

        <div className="summary-total">
          <span>Tổng cộng:</span>
          <span className="summary-total-amount">{totalPrice.toLocaleString('vi-VN')} ₫</span>
        </div>
      </div>
    </div>
  );
}

// ----- InputField -----
function InputField({ label, value, onChange, textarea, type = "text", pattern, placeholder, maxLength }) {
  return (
    <div className="checkout-input-group">
      <label className="checkout-label">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows="3"
          className="checkout-textarea"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="checkout-input"
          pattern={pattern}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      )}
    </div>
  );
}
