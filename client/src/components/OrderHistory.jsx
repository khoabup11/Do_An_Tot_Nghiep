import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ReviewModal from "./ReviewModal";
import "./OrderHistory.css";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewModal, setReviewModal] = useState({
    isOpen: false,
    product: null,
    orderId: null,
    existingReview: null,
  });
  const [itemReviews, setItemReviews] = useState({}); // { "itemId_orderId": review }

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem('user'));
        if (!userData?.id) {
          setError('⚠️ Bạn cần đăng nhập để xem đơn hàng');
          setOrders([]);
          setLoading(false);
          return;
        }

        const endpoint = `/orders/${userData.id}`;
        console.log('[OrderHistory] fetching:', endpoint);

        const res = await api.get(endpoint);
        const ordersData = res.data || [];
        setOrders(ordersData);
        
        // Fetch reviews for all delivered orders
        await fetchReviewsForOrders(ordersData, userData.id);
      } catch (err) {
        console.error('❌ Lỗi khi tải đơn hàng:', err.response?.data || err.message);
        setError(err.response?.data?.message || 'Không thể tải đơn hàng');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Fetch reviews for delivered orders
  const fetchReviewsForOrders = async (orders, userId) => {
    const reviewsMap = {};
    
    for (const order of orders) {
      const statusLower = (order.status || "").toLowerCase();
      const isDelivered = 
        statusLower.includes("giao thành công") || 
        statusLower.includes("delivered") || 
        statusLower.includes("hoàn thành") || 
        statusLower.includes("completed");
      
      if (isDelivered && order.items) {
        for (const item of order.items) {
          const productId = item.productId || item.id;
          if (productId) {
            try {
              const res = await api.get("/reviews/user-review", {
                params: {
                  userId,
                  productId,
                  orderId: order._id,
                },
              });
              if (res.data.review) {
                const key = `${item.name}_${order._id}`;
                reviewsMap[key] = res.data.review;
              }
            } catch (err) {
              console.error("❌ Error fetching review:", err);
            }
          }
        }
      }
    }
    
    setItemReviews(reviewsMap);
  };

  // Hàm lấy status step cho tracking
  const getStatusStep = (status, paymentStatus) => {
    const statusLower = (status || "").toLowerCase();
    const paymentLower = (paymentStatus || "").toLowerCase();
    
    // Nếu thanh toán thất bại hoặc đã hủy
    if (paymentLower === "failed" || statusLower.includes("đã hủy") || statusLower.includes("cancelled")) return 0;
    
    // Bước 1: Xác nhận đơn hàng (sau khi thanh toán thành công hoặc COD)
    if (paymentLower === "paid" || paymentLower === "unpaid") {
      if (statusLower.includes("xác nhận") || statusLower.includes("confirmed")) return 1;
      
      // Bước 2: Chuẩn bị đơn hàng
      if (statusLower.includes("chuẩn bị") || statusLower.includes("preparing")) return 2;
      
      // Bước 3: Đang giao hàng
      if (statusLower.includes("đang giao") || statusLower.includes("shipping") || statusLower.includes("delivering")) return 3;
      
      // Bước 4: Giao thành công
      if (statusLower.includes("giao thành công") || statusLower.includes("delivered") || statusLower.includes("hoàn thành") || statusLower.includes("completed")) return 4;
    }
    
    return 0;
  };

  // Hàm format payment status
  const formatPaymentStatus = (paymentStatus, method, orderStatus) => {
    const status = (paymentStatus || "").toLowerCase();
    const paymentMethod = (method || "").toLowerCase();
    
    // COD: chỉ hiển thị "Đã thanh toán" khi paymentStatus = "paid" (sau khi nhận hàng)
    // COD với unpaid: hiển thị "Thanh toán khi nhận hàng"
    if (paymentMethod === "cod") {
      if (status === "paid") {
        return { text: "Đã thanh toán", class: "paid", icon: "✅" };
      }
      // COD unpaid: không hiển thị trạng thái thanh toán (vì sẽ thanh toán khi nhận hàng)
      return { text: "Thanh toán khi nhận hàng", class: "cod", icon: "💵", hide: false };
    }
    
    // Online payment (paypal/momo)
    if (paymentMethod === "paypal" || paymentMethod === "momo") {
      if (status === "paid") {
        return { text: "Đã thanh toán", class: "paid", icon: "✅" };
      }
      if (status === "unpaid") {
        return { text: "Chưa thanh toán", class: "unpaid", icon: "⏳" };
      }
      if (status === "failed") {
        return { text: "Thanh toán thất bại", class: "failed", icon: "❌" };
      }
    }
    
    return { text: "Chưa xác định", class: "unknown", icon: "❓" };
  };

  // Hàm format order status
  const formatOrderStatus = (status) => {
    const statusLower = (status || "").toLowerCase();
    if (statusLower.includes("xác nhận") || statusLower.includes("confirmed")) {
      return { text: "Xác nhận đơn hàng", class: "confirmed", icon: "✅" };
    }
    if (statusLower.includes("chuẩn bị") || statusLower.includes("preparing")) {
      return { text: "Chuẩn bị đơn hàng", class: "preparing", icon: "📦" };
    }
    if (statusLower.includes("đang giao") || statusLower.includes("shipping") || statusLower.includes("delivering")) {
      return { text: "Đang giao hàng", class: "shipping", icon: "🚚" };
    }
    if (statusLower.includes("giao thành công") || statusLower.includes("delivered")) {
      return { text: "Giao thành công", class: "delivered", icon: "✅" };
    }
    if (statusLower.includes("hoàn thành") || statusLower.includes("completed")) {
      return { text: "Giao thành công", class: "completed", icon: "✅" };
    }
    if (statusLower.includes("đã hủy") || statusLower.includes("cancelled")) {
      return { text: "Đã hủy", class: "cancelled", icon: "❌" };
    }
    return { text: status || "Chưa xác định", class: "unknown", icon: "❓" };
  };

  // Kiểm tra đơn hàng đã giao thành công chưa
  const isOrderDelivered = (status) => {
    const statusLower = (status || "").toLowerCase();
    return (
      statusLower.includes("giao thành công") ||
      statusLower.includes("delivered") ||
      statusLower.includes("hoàn thành") ||
      statusLower.includes("completed")
    );
  };

  // Mở modal đánh giá
  const handleOpenReview = async (item, orderId, isEdit = false) => {
    try {
      let product = null;
      let existingReview = null;
      
      // Nếu có productId, fetch product từ API
      if (item.productId || item.id) {
        const productId = item.productId || item.id;
        try {
          const res = await api.get(`/public/products/detail/${productId}`);
          product = res.data;
        } catch (err) {
          console.error("❌ Error fetching product:", err);
          // Nếu không tìm thấy, tạo product object từ item
          product = {
            _id: productId,
            name: item.name,
            image: item.image,
            brand: "",
          };
        }
      } else {
        // Nếu không có productId, tạo product object từ item
        product = {
          _id: null,
          name: item.name,
          image: item.image,
          brand: "",
        };
      }

      // Nếu là edit mode, lấy existing review
      if (isEdit) {
        const key = `${item.name}_${orderId}`;
        existingReview = itemReviews[key] || null;
        
        // Nếu chưa có trong cache, fetch từ API
        if (!existingReview && (item.productId || item.id)) {
          try {
            const userData = JSON.parse(localStorage.getItem("user"));
            const res = await api.get("/reviews/user-review", {
              params: {
                userId: userData?.id,
                productId: item.productId || item.id,
                orderId,
              },
            });
            existingReview = res.data.review || null;
          } catch (err) {
            console.error("❌ Error fetching existing review:", err);
          }
        }
      }

      setReviewModal({
        isOpen: true,
        product,
        orderId,
        existingReview,
      });
    } catch (err) {
      console.error("❌ Error opening review modal:", err);
    }
  };

  // Đóng modal đánh giá
  const handleCloseReview = () => {
    setReviewModal({
      isOpen: false,
      product: null,
      orderId: null,
      existingReview: null,
    });
  };

  // Callback sau khi đánh giá thành công
  const handleReviewSubmitted = async () => {
    // Refresh reviews
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData?.id) {
      await fetchReviewsForOrders(orders, userData.id);
    }
  };

  // Xóa review
  const handleDeleteReview = async (reviewId, item, orderId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa đánh giá này không?")) {
      return;
    }

    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      await api.delete(`/reviews/${reviewId}`, {
        data: { userId: userData?.id, isAdmin: false },
      });

      // Xóa review khỏi cache
      const reviewKey = `${item.name}_${orderId}`;
      setItemReviews((prev) => {
        const newReviews = { ...prev };
        delete newReviews[reviewKey];
        return newReviews;
      });

      // Hiển thị thông báo
      alert("✅ Xóa đánh giá thành công!");
    } catch (err) {
      console.error("❌ Error deleting review:", err);
      alert(err.response?.data?.message || "Lỗi khi xóa đánh giá");
    }
  };

  // Kiểm tra đơn hàng có thể hủy không
  const canCancelOrder = (order) => {
    const statusLower = (order.status || "").toLowerCase();
    return (
      statusLower.includes("đang xử lý") ||
      statusLower.includes("xác nhận đơn hàng") ||
      statusLower.includes("confirmed") ||
      order.status === "Đang xử lý" ||
      order.status === "Xác nhận đơn hàng"
    );
  };

  // Hủy đơn hàng
  const handleCancelOrder = async (orderId, order) => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (!userData?.id) {
      alert("⚠️ Bạn cần đăng nhập để hủy đơn hàng");
      return;
    }

    // Kiểm tra xem đơn hàng đã thanh toán chưa
    const hasPaid = order.paymentStatus === "paid";
    const isOnlinePayment = order.method === "paypal" || order.method === "momo";
    const requiresRefund = hasPaid && isOnlinePayment;

    const confirmMessage = `⚠️ XÁC NHẬN HỦY ĐƠN HÀNG\n\n` +
      `Bạn có chắc chắn muốn hủy đơn hàng này không?\n\n` +
      `⚠️ Lưu ý:\n` +
      `- Đơn hàng sẽ được đánh dấu là "Đã hủy"\n` +
      (requiresRefund 
        ? `- ⚠️ Đơn hàng đã thanh toán ${order.totalPrice.toLocaleString('vi-VN')}₫ qua ${order.method === "paypal" ? "PayPal" : "MoMo"}\n` +
          `- Vui lòng liên hệ cửa hàng để được hoàn tiền\n`
        : `- Nếu đã thanh toán, tiền sẽ được hoàn lại theo chính sách của cửa hàng\n`) +
      `- Bạn không thể hoàn tác hành động này\n\n` +
      `Bạn có muốn tiếp tục?`;

    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      const res = await api.post(`/orders/${orderId}/cancel`, {
        userId: userData.id,
      });

      if (res.data.message) {
        // Nếu cần hoàn tiền, hiển thị thông báo với thông tin liên hệ
        if (res.data.requiresRefund) {
          const refundMessage = `✅ ${res.data.message}\n\n` +
            `💰 THÔNG TIN HOÀN TIỀN\n\n` +
            `Số tiền cần hoàn: ${res.data.refundAmount.toLocaleString('vi-VN')}₫\n\n` +
            `💬 Vui lòng liên hệ Zalo để được hoàn tiền:\n` +
            `   Zalo: 0914 931 123\n\n` +
            `Thông tin đơn hàng: #${orderId.slice(-8).toUpperCase()}`;
          alert(refundMessage);
        } else {
          alert(`✅ ${res.data.message}`);
        }
        
        // Refresh danh sách đơn hàng
        const ordersRes = await api.get(`/orders/${userData.id}`);
        const ordersData = ordersRes.data || [];
        setOrders(ordersData);
        await fetchReviewsForOrders(ordersData, userData.id);
      }
    } catch (err) {
      console.error("❌ Error cancelling order:", err);
      const errorMsg = err.response?.data?.message || "Lỗi khi hủy đơn hàng";
      alert(`❌ ${errorMsg}`);
    }
  };

  if (loading) {
    return (
      <div className="order-history-container">
        <div className="order-loading">
          <div className="loading-spinner"></div>
          <p>⏳ Đang tải đơn hàng...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-history-container">
        <div className="order-error">
          <p>❌ {error}</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="order-history-container">
        <div className="order-empty">
          <div className="empty-icon">📦</div>
          <h3>Bạn chưa có đơn hàng nào</h3>
          <p>Hãy mua sắm để xem lịch sử đơn hàng của bạn tại đây</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-container">
      <div className="order-history-header">
        <h1>📦 Lịch sử đơn hàng</h1>
        <p className="order-count">Tổng cộng: <strong>{orders.length}</strong> đơn hàng</p>
      </div>

      <div className="order-history-list">
        {orders.map((order) => {
          const paymentInfo = formatPaymentStatus(order.paymentStatus, order.method, order.status);
          const orderInfo = formatOrderStatus(order.status);
          const statusStep = getStatusStep(order.status, order.paymentStatus);
          const totalItems = order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;

          return (
            <div key={order._id} className="order-card">
              {/* Header với mã đơn hàng và ngày */}
              <div className="order-card-header">
                <div className="order-id-section">
                  <span className="order-id-label">Mã đơn hàng:</span>
                  <span className="order-id-value">#{order._id?.slice(-8).toUpperCase() || "N/A"}</span>
                </div>
                <div className="order-date-section">
                  <span className="order-date-icon">🕒</span>
                  <span className="order-date-text">
                    {new Date(order.createdAt).toLocaleString('vi-VN', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>

              {/* Thông tin người đặt hàng */}
              {order.info && (
                <div className="order-customer-info">
                  <h3 className="section-title">👤 Thông tin người nhận</h3>
                  <div className="customer-details">
                    <div className="customer-detail-item">
                      <span className="detail-label">Họ tên:</span>
                      <span className="detail-value">{order.info.fullName || "N/A"}</span>
                    </div>
                    <div className="customer-detail-item">
                      <span className="detail-label">Số điện thoại:</span>
                      <span className="detail-value">{order.info.phone || "N/A"}</span>
                    </div>
                    <div className="customer-detail-item full-width">
                      <span className="detail-label">Địa chỉ:</span>
                      <span className="detail-value">{order.info.address || "N/A"}</span>
                    </div>
                    {order.info.note && (
                      <div className="customer-detail-item full-width">
                        <span className="detail-label">Ghi chú:</span>
                        <span className="detail-value note">{order.info.note}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Danh sách sản phẩm */}
              <div className="order-products-section">
                <h3 className="section-title">
                  🛍️ Sản phẩm <span className="product-count">({totalItems} sản phẩm)</span>
                </h3>
                <div className="order-items-list">
                  {order.items?.map((item, idx) => {
                    const isDelivered = isOrderDelivered(order.status);
                    const reviewKey = `${item.name}_${order._id}`;
                    const existingReview = itemReviews[reviewKey];
                    
                    return (
                      <div key={idx} className="order-item-card">
                        <img 
                          src={productImage(item.image, item.name)} onError={(e) => productImageError(e, item.name)} 
                          alt={item.name} 
                          className="order-item-image" 
                        />
                        <div className="order-item-details">
                          <h4 className="item-name">{item.name || "Sản phẩm không tên"}</h4>
                          <div className="item-meta">
                            <span className="item-quantity">
                              <strong>Số lượng:</strong> {item.quantity || 0}
                            </span>
                            <span className="item-price">
                              <strong>Đơn giá:</strong> {(item.price || 0).toLocaleString('vi-VN')}₫
                            </span>
                          </div>
                          <div className="item-total">
                            <strong>Thành tiền:</strong> 
                            <span className="item-total-amount">
                              {((item.price || 0) * (item.quantity || 0)).toLocaleString('vi-VN')}₫
                            </span>
                          </div>
                          {isDelivered && (item.productId || item.id) && (
                            <div className="review-actions">
                              {existingReview ? (
                                <>
                                  <div className="existing-review-info">
                                    <span className="review-rating-display">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <span key={i} className={i < existingReview.rating ? "star-filled" : "star-empty"}>
                                          ⭐
                                        </span>
                                      ))}
                                    </span>
                                    {existingReview.comment && (
                                      <p className="review-comment-preview">
                                        "{existingReview.comment.substring(0, 50)}
                                        {existingReview.comment.length > 50 ? "..." : ""}"
                                      </p>
                                    )}
                                  </div>
                                  <div className="review-action-buttons">
                                    <button
                                      className="review-btn edit-review-btn"
                                      onClick={() => handleOpenReview(item, order._id, true)}
                                    >
                                      ✏️ Chỉnh sửa
                                    </button>
                                    <button
                                      className="review-btn delete-review-btn"
                                      onClick={() => handleDeleteReview(existingReview._id, item, order._id)}
                                    >
                                      🗑️ Xóa
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <button
                                  className="review-btn"
                                  onClick={() => handleOpenReview(item, order._id, false)}
                                >
                                  ⭐ Đánh giá sản phẩm
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tracking Status */}
              <div className="order-tracking-section">
                <h3 className="section-title">📍 Theo dõi đơn hàng</h3>
                <div className="tracking-timeline">
                  <div className={`tracking-step ${statusStep >= 1 ? 'active' : ''} ${statusStep > 1 ? 'completed' : ''}`}>
                    <div className="step-icon">✅</div>
                    <div className="step-content">
                      <div className="step-title">Xác nhận đơn hàng</div>
                      <div className="step-status">{statusStep >= 1 ? (statusStep > 1 ? 'Đã xác nhận' : 'Đang xác nhận') : 'Chờ xác nhận'}</div>
                    </div>
                  </div>
                  <div className={`tracking-step ${statusStep >= 2 ? 'active' : ''} ${statusStep > 2 ? 'completed' : ''}`}>
                    <div className="step-icon">📦</div>
                    <div className="step-content">
                      <div className="step-title">Chuẩn bị đơn hàng</div>
                      <div className="step-status">{statusStep >= 2 ? (statusStep > 2 ? 'Đã chuẩn bị' : 'Đang chuẩn bị') : 'Chờ chuẩn bị'}</div>
                    </div>
                  </div>
                  <div className={`tracking-step ${statusStep >= 3 ? 'active' : ''} ${statusStep > 3 ? 'completed' : ''}`}>
                    <div className="step-icon">🚚</div>
                    <div className="step-content">
                      <div className="step-title">Đang giao hàng</div>
                      <div className="step-status">{statusStep >= 3 ? (statusStep > 3 ? 'Đã giao' : 'Đang giao') : 'Chờ giao hàng'}</div>
                    </div>
                  </div>
                  <div className={`tracking-step ${statusStep >= 4 ? 'active' : ''} ${statusStep > 4 ? 'completed' : ''}`}>
                    <div className="step-icon">🎉</div>
                    <div className="step-content">
                      <div className="step-title">Giao thành công</div>
                      <div className="step-status">{statusStep >= 4 ? 'Đã nhận hàng' : 'Chờ hoàn thành'}</div>
                    </div>
                  </div>
                </div>
                {/* Payment Status Display - Chỉ hiển thị cho online payment hoặc COD đã thanh toán */}
                {(order.method !== "cod" || order.paymentStatus === "paid") && (
                  <div className="payment-status-display">
                    <div className="payment-status-label">Trạng thái thanh toán:</div>
                    <div className={`payment-status-badge ${paymentInfo.class}`}>
                      <span>{paymentInfo.icon}</span>
                      <span>{paymentInfo.text}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Tổng kết thanh toán */}
              <div className="order-summary-section">
                <div className="summary-row">
                  <span className="summary-label">Tạm tính:</span>
                  <span className="summary-value">
                    {(order.subtotal || (order.totalPrice - (order.shippingFee || 0) + (order.discountAmount || 0))).toLocaleString('vi-VN')}₫
                  </span>
                </div>
                {(order.shippingFee || 0) > 0 && (
                  <div className="summary-row shipping">
                    <span className="summary-label">Phí vận chuyển:</span>
                    <span className="summary-value">
                      {order.shippingFee.toLocaleString('vi-VN')}₫
                    </span>
                  </div>
                )}
                {(order.shippingFee || 0) === 0 && (
                  <div className="summary-row shipping free">
                    <span className="summary-label">Phí vận chuyển:</span>
                    <span className="summary-value">
                      Miễn phí
                    </span>
                  </div>
                )}
                {order.promoCode && order.discountAmount > 0 && (
                  <div className="summary-row discount">
                    <span className="summary-label">
                      Giảm giá ({order.promoCode}):
                    </span>
                    <span className="summary-value">
                      -{order.discountAmount.toLocaleString('vi-VN')}₫
                    </span>
                  </div>
                )}
                <div className="summary-row total">
                  <span className="summary-label">Tổng cộng:</span>
                  <span className="summary-value">
                    {order.totalPrice.toLocaleString('vi-VN')}₫
                  </span>
                </div>
                <div className="summary-row method">
                  <span className="summary-label">Phương thức thanh toán:</span>
                  <span className={`summary-value payment-method ${order.method}`}>
                    {order.method === "cod" 
                      ? "💵 COD (Thanh toán khi nhận hàng)" 
                      : order.method === "paypal"
                      ? "💳 PayPal"
                      : order.method === "momo"
                      ? "📱 MoMo"
                      : "💳 Thanh toán online"}
                  </span>
                </div>
              </div>

              {/* Status badges - Ẩn payment badge cho COD chưa thanh toán */}
              <div className="order-status-badges">
                {/* Chỉ hiển thị payment badge cho online payment hoặc COD đã thanh toán */}
                {(order.method !== "cod" || order.paymentStatus === "paid") && (
                  <div className={`status-badge payment ${paymentInfo.class}`}>
                    <span className="badge-icon">{paymentInfo.icon}</span>
                    <span className="badge-text">{paymentInfo.text}</span>
                  </div>
                )}
                <div className={`status-badge order ${orderInfo.class}`}>
                  <span className="badge-icon">{orderInfo.icon}</span>
                  <span className="badge-text">{orderInfo.text}</span>
                </div>
              </div>

              {/* Nút hủy đơn hàng - chỉ hiển thị khi có thể hủy */}
              {canCancelOrder(order) && (
                <div className="order-cancel-section">
                  <button
                    className="cancel-order-btn"
                    onClick={() => handleCancelOrder(order._id, order)}
                  >
                    🚫 Hủy đơn hàng
                  </button>
                  <p className="cancel-order-note">
                    ⚠️ Bạn chỉ có thể hủy đơn hàng khi admin chưa xác nhận. Nếu đã thanh toán, tiền sẽ được hoàn lại.
                  </p>
                </div>
              )}

              {/* Thông tin hoàn tiền - hiển thị khi đơn hàng đã hủy và đã thanh toán online */}
              {order.status === "Đã hủy" && 
               (order.paymentStatus === "paid") && 
               (order.method === "paypal" || order.method === "momo") && (
                <div className="refund-info-section">
                  <div className="refund-info-header">
                    <span className="refund-icon">💰</span>
                    <h3 className="refund-title">Thông tin hoàn tiền</h3>
                  </div>
                  <div className="refund-content">
                    <div className="refund-summary">
                      <div className="refund-summary-item">
                        <span className="refund-summary-label">Số tiền:</span>
                        <span className="refund-summary-value">{order.totalPrice.toLocaleString('vi-VN')}₫</span>
                      </div>
                      <div className="refund-summary-item">
                        <span className="refund-summary-label">Thanh toán:</span>
                        <span className="refund-summary-value">
                          {order.method === "paypal" ? "💳 PayPal" : "📱 MoMo"}
                        </span>
                      </div>
                    </div>
                    <div className="refund-action">
                      <div className="refund-action-icon">💬</div>
                      <div className="refund-action-content">
                        <p className="refund-action-text">Liên hệ Zalo để được hoàn tiền</p>
                        <a href="https://zalo.me/0914931123" target="_blank" rel="noopener noreferrer" className="refund-zalo-link">
                          <span className="zalo-icon">💬</span>
                          <span>0914 931 123</span>
                        </a>
                      </div>
                    </div>
                    <div className="refund-note-compact">
                      <span className="note-icon">ℹ️</span>
                      <span>Mã đơn: <strong>#{order._id?.slice(-8).toUpperCase()}</strong></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Review Modal */}
      {reviewModal.isOpen && reviewModal.product && (
        <ReviewModal
          isOpen={reviewModal.isOpen}
          onClose={handleCloseReview}
          product={reviewModal.product}
          orderId={reviewModal.orderId}
          userId={JSON.parse(localStorage.getItem("user"))?.id}
          existingReview={reviewModal.existingReview}
          onReviewSubmitted={handleReviewSubmitted}
        />
      )}
    </div>
  );
}
