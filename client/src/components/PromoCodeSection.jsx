import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";

export default function PromoCodeSection() {
  const [promoCodes, setPromoCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPromo, setSelectedPromo] = useState(null);

  useEffect(() => {
    const fetchPromoCodes = async () => {
      try {
        setLoading(true);
        const res = await api.get("/promo-code/active");
        setPromoCodes(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Lỗi khi tải mã giảm giá:", err);
        setPromoCodes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPromoCodes();
  }, []);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`✅ Đã sao chép mã: ${code}`, {
      position: "top-right",
      autoClose: 2000,
    });
    setSelectedPromo(null); // Đóng modal sau khi sao chép
  };

  const openConditionsModal = (promo) => {
    setSelectedPromo(promo);
  };

  const closeModal = () => {
    setSelectedPromo(null);
  };

  if (loading) {
    return null;
  }

  if (promoCodes.length === 0) {
    return null;
  }

  return (
    <div className="promo-code-section">
      <div className="deli-promo-heading"><span>ƯU ĐÃI DELI</span><h2>Ưu đãi dành cho bạn</h2></div>
      <div className="promo-codes-grid-home">
        {promoCodes.map((promo) => (
          <div key={promo._id} className="promo-code-card-home">
            <div className="promo-code-card-content-home">
              <div className="promo-code-header-home">
                <h3 className="promo-code-title-home">
                  Nhập mã: <span className="promo-code-value-home">{promo.code}</span>
                </h3>
              </div>
              <div className="promo-code-description-home">
                <p>
                  Giảm{" "}
                  {promo.discountType === "percentage"
                    ? `${promo.discountValue}%`
                    : `${promo.discountValue.toLocaleString("vi-VN")}₫`}{" "}
                  cho đơn hàng từ {promo.minOrderAmount.toLocaleString("vi-VN")}₫
                </p>
                {promo.description && !/^giảm\s/i.test(promo.description.trim()) && (
                  <p className="promo-code-detail-home">{promo.description}</p>
                )}
              </div>
              <div className="promo-code-actions-home">
                <button
                  className="promo-copy-btn"
                  onClick={() => copyToClipboard(promo.code)}
                >
                  Sao chép
                </button>
                <button 
                  className="promo-conditions-btn"
                  onClick={() => openConditionsModal(promo)}
                >
                  Điều kiện
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal điều kiện */}
      {selectedPromo && (
        <div className="promo-modal-overlay" onClick={closeModal}>
          <div className="promo-modal" onClick={(e) => e.stopPropagation()}>
            <button className="promo-modal-close" onClick={closeModal}>
              <FaTimes />
            </button>
            <h2 className="promo-modal-title">
              Nhập mã: <span className="promo-modal-code">{selectedPromo.code}</span>
            </h2>
            <div className="promo-modal-content">
              <div className="promo-modal-field">
                <span className="promo-modal-label">Mã khuyến mãi:</span>
                <span className="promo-modal-value">{selectedPromo.code}</span>
              </div>
              <div className="promo-modal-field">
                <span className="promo-modal-label">Điều kiện:</span>
                <ul className="promo-modal-conditions">
                  <li>Đơn hàng từ {selectedPromo.minOrderAmount.toLocaleString("vi-VN")}₫</li>
                  {selectedPromo.description && (
                    <li>{selectedPromo.description}</li>
                  )}
                  {!selectedPromo.description && (
                    <li>Áp dụng cho tất cả đơn hàng</li>
                  )}
                </ul>
              </div>
            </div>
            <div className="promo-modal-actions">
              <button className="promo-modal-close-btn" onClick={closeModal}>
                Đóng
              </button>
              <button 
                className="promo-modal-copy-btn"
                onClick={() => copyToClipboard(selectedPromo.code)}
              >
                Sao chép
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

