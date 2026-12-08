import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import "./ProductDetail.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaHeart, FaShareAlt, FaTruck, FaShieldAlt, FaUndo, FaCheckCircle, FaStar } from "react-icons/fa";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const navigate = useNavigate();

  const getCategoryName = (category) => {
    const categoryMap = {
      "ca-phe-nguyen-chat": "Cà Phê Nguyên Chất",
      "ca-phe-truyen-thong": "Cà Phê Truyền Thống",
      "ca-phe-tien-loi": "Cà Phê Tiện Lợi",
    };
    return categoryMap[category] || category;
  };

  const getCategorySlug = (category) => {
    return category || "";
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description?.substring(0, 100) || "",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("✅ Đã sao chép link sản phẩm!", {
        position: "top-right",
        autoClose: 2000,
      });
    }
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.info(isFavorite ? "💔 Đã bỏ yêu thích" : "❤️ Đã thêm vào yêu thích", {
      position: "top-right",
      autoClose: 1500,
    });
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log("📡 Fetch:", `/public/products/detail/${id}`);
        const res = await api.get(`/public/products/detail/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("❌ ERROR LOAD:", err);
        let msg = "Không thể tải thông tin sản phẩm";
        if (err?.response?.status === 404) msg = "Sản phẩm không tồn tại (404)";
        else if (err?.response?.data?.message) msg = err.response.data.message;
        else if (err?.message) msg = err.message;
        setError(msg);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchProduct();
      fetchReviews();
    }
  }, [id]);

  // Fetch reviews
  const fetchReviews = async () => {
    if (!id) return;
    try {
      setReviewsLoading(true);
      const res = await api.get(`/reviews/product/${id}`);
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Error fetching reviews:", err);
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail">
        <div style={{ 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", 
          justifyContent: "center", 
          minHeight: "400px",
          gap: "20px"
        }}>
          <div style={{
            width: "50px",
            height: "50px",
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #667eea",
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }}></div>
          <p style={{ 
            fontSize: "18px", 
            color: "#4a5568",
            fontWeight: "500"
          }}>⏳ Đang tải thông tin sản phẩm...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="product-detail">
        <div style={{ 
          textAlign: "center", 
          padding: "60px 20px",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>⚠️</div>
          <h2 style={{ color: "#e53e3e", marginBottom: "10px", fontSize: "24px" }}>Lỗi tải sản phẩm</h2>
          <p style={{ color: "#718096", fontSize: "16px", marginBottom: "30px" }}>{error}</p>
          <button 
            className="back-top-btn" 
            onClick={() => window.location.reload()}
            style={{ marginTop: "20px" }}
          >
            🔄 Thử lại
          </button>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="product-detail">
        <div style={{ 
          textAlign: "center", 
          padding: "60px 20px",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🔍</div>
          <h2 style={{ color: "#4a5568", marginBottom: "10px", fontSize: "24px" }}>Không tìm thấy sản phẩm</h2>
          <p style={{ color: "#718096", fontSize: "16px", marginBottom: "30px" }}>
            Sản phẩm bạn đang tìm có thể không tồn tại hoặc đã bị xóa.
          </p>
          <button className="back-top-btn" onClick={() => navigate("/")}>
            🏠 Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (type) => {
    setQuantity((prev) => (type === "plus" ? prev + 1 : Math.max(prev - 1, 1)));
  };

  const handleAddToCart = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.warning("⚠️ Bạn cần đăng nhập để thêm vào giỏ!", { position: "top-right" });
      window.dispatchEvent(new Event("openLoginForm"));
      return false;
    }

    const cartKey = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const exist = cart.find((item) => item.id === product._id);

    if (exist) exist.quantity += quantity;
    else {
      cart.push({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success(`🛒 Đã thêm ${quantity} ${product.name} vào giỏ!`, {
      position: "bottom-right",
      autoClose: 1500,
      theme: "colored",
    });
    return true;
  };

  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.warning("⚠️ Bạn cần đăng nhập để mua hàng!", { position: "top-right" });
      window.dispatchEvent(new Event("openLoginForm"));
      return;
    }
    if (handleAddToCart()) navigate("/checkout");
  };

  const renderDescription = () => {
    if (!product.description) {
      return (
        <div className="desc-empty">
          <div className="desc-empty-icon">📝</div>
          <p className="desc-empty-text">Chưa có mô tả cho sản phẩm này.</p>
        </div>
      );
    }

    // Xử lý mô tả với formatting tốt hơn
    const formatDescription = (text) => {
      // Tách theo dòng
      let formatted = text
        .split(/\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      // Nhóm các phần có tiêu đề (Bước, Hướng dẫn, Lưu ý, etc.)
      const sections = [];
      let currentSection = { title: null, content: [] };

      formatted.forEach((line) => {
        // Kiểm tra nếu là tiêu đề
        const titleMatch = line.match(/^(Bước\s*\d+|Hướng dẫn|Lưu ý|Đặc điểm|Thông tin|Công dụng|Cách sử dụng|Bảo quản)[:：]?\s*(.*)$/i);
        
        if (titleMatch) {
          // Lưu section cũ nếu có
          if (currentSection.title || currentSection.content.length > 0) {
            sections.push({ ...currentSection });
          }
          // Tạo section mới
          currentSection = {
            title: titleMatch[1] + (titleMatch[2] ? `: ${titleMatch[2]}` : ''),
            content: []
          };
        } else {
          currentSection.content.push(line);
        }
      });

      // Thêm section cuối cùng
      if (currentSection.title || currentSection.content.length > 0) {
        sections.push(currentSection);
      }

      // Nếu không có sections, trả về dạng đơn giản
      if (sections.length === 0) {
        return (
          <div className="desc-simple">
            {formatted.map((line, i) => (
              <p key={i} className="desc-line">{line}</p>
            ))}
          </div>
        );
      }

      // Render sections
      return (
        <div className="desc-sections">
          {sections.map((section, idx) => (
            <div key={idx} className="desc-section-item">
              {section.title && (
                <h4 className="desc-section-title">
                  <span className="desc-section-icon">▸</span>
                  {section.title}
                </h4>
              )}
              <div className="desc-section-body">
                {section.content.map((line, i) => (
                  <p key={i} className="desc-line">
                    {line.startsWith('•') || line.startsWith('-') ? (
                      <span className="desc-bullet">{line}</span>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    };

    return formatDescription(product.description);
  };

  return (
    <div className="product-detail">
      <ToastContainer />
      
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span className="breadcrumb-separator">/</span>
        {product.category && (
          <>
            <Link to={`/category/${getCategorySlug(product.category)}`}>
              {getCategoryName(product.category)}
            </Link>
            <span className="breadcrumb-separator">/</span>
          </>
        )}
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="product-card">
        <div className="image-section">
          <div className="product-image-wrapper">
            <img
              src={productImage(product.image, product.name)} onError={(e) => productImageError(e, product.name)}
              alt={product.name}
              className="product-image"
            />
            <div className="product-badges">
              {product.inStock !== false ? (
                <span className="badge badge-stock">
                  <FaCheckCircle /> Còn hàng
                </span>
              ) : (
                <span className="badge badge-out-of-stock">
                  ❌ Hết hàng
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="product-info">
          <div className="product-header">
            <div className="product-title-section">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-actions-top">
                <button 
                  className={`action-icon-btn ${isFavorite ? 'active' : ''}`}
                  onClick={handleFavorite}
                  title="Yêu thích"
                >
                  <FaHeart />
                </button>
                <button 
                  className="action-icon-btn"
                  onClick={handleShare}
                  title="Chia sẻ"
                >
                  <FaShareAlt />
                </button>
              </div>
            </div>
            {product.category && (
              <Link 
                to={`/category/${getCategorySlug(product.category)}`}
                className="category-badge"
              >
                {getCategoryName(product.category)}
              </Link>
            )}
          </div>

          <div className="product-meta">
            {product.brand && (
              <div className="meta-item">
                <span className="meta-label">Thương hiệu:</span>
                <span className="meta-value">{product.brand}</span>
              </div>
            )}
            {product.productCode && (
              <div className="meta-item">
                <span className="meta-label">Mã sản phẩm:</span>
                <span className="meta-value">{product.productCode}</span>
              </div>
            )}
            {product.weight && (
              <div className="meta-item">
                <span className="meta-label">Khối lượng:</span>
                <span className="meta-value">{product.weight}</span>
              </div>
            )}
            {/* Rating Display */}
            {(product.averageRating > 0 || product.totalReviews > 0) && (
              <div className="meta-item rating-display">
                <span className="meta-label">Đánh giá:</span>
                <div className="rating-value">
                  <FaStar className="star-icon filled" />
                  <span className="rating-number">
                    {product.averageRating?.toFixed(1) || "0.0"}
                  </span>
                  <span className="rating-count">
                    ({product.totalReviews || 0} đánh giá)
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="price-section">
            <div className="price-label">Giá bán</div>
            <div className="price-amount">
              {product.price > 0 ? (
                <>
                  {(product.price || 0).toLocaleString('vi-VN')}₫
                </>
              ) : (
                <span className="price-contact">Liên hệ để biết giá</span>
              )}
            </div>
          </div>

          <div className="quantity-section">
            <span className="quantity-label">Số lượng:</span>
            <div className="quantity-control">
              <button 
                onClick={() => handleQuantityChange("minus")}
                disabled={quantity <= 1}
                className="quantity-btn"
              >
                −
              </button>
              <span className="quantity-value">{quantity}</span>
              <button 
                onClick={() => handleQuantityChange("plus")}
                className="quantity-btn"
              >
                +
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="btn-add-cart"
              onClick={handleAddToCart}
              disabled={!product.price || product.price <= 0}
            >
              <span>🛒</span> Thêm vào giỏ hàng
            </button>
            <button 
              className="btn-buy-now"
              onClick={handleBuyNow}
              disabled={!product.price || product.price <= 0}
            >
              <span>⚡</span> Mua ngay
            </button>
          </div>

          {/* Shipping & Warranty Info */}
          <div className="product-features">
            <div className="feature-item">
              <FaTruck className="feature-icon" />
              <div className="feature-content">
                <strong>Miễn phí vận chuyển</strong>
                <span>Cho đơn hàng từ 500.000₫</span>
              </div>
            </div>
            <div className="feature-item">
              <FaShieldAlt className="feature-icon" />
              <div className="feature-content">
                <strong>Chất lượng đảm bảo</strong>
                <span>Nguồn gốc rõ ràng</span>
              </div>
            </div>
            <div className="feature-item">
              <FaUndo className="feature-icon" />
              <div className="feature-content">
                <strong>Đổi trả dễ dàng</strong>
                <span>Hỗ trợ 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="desc-section">
        <h3 className="section-title">
          <span>📜</span> Mô tả sản phẩm
        </h3>
        <div className="desc-content">
          {renderDescription()}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h3 className="section-title">
          <span>⭐</span> Đánh giá sản phẩm
          {product.totalReviews > 0 && (
            <span className="reviews-count-badge">
              ({product.totalReviews || 0} đánh giá)
            </span>
          )}
        </h3>

        {reviewsLoading ? (
          <div className="reviews-loading">
            <div className="loading-spinner-small"></div>
            <p>Đang tải đánh giá...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="reviews-empty">
            <div className="reviews-empty-icon">⭐</div>
            <p>Chưa có đánh giá nào cho sản phẩm này.</p>
            <p className="reviews-empty-hint">
              Hãy mua sản phẩm và đánh giá sau khi nhận hàng!
            </p>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review._id} className="review-item">
                <div className="review-header">
                  <div className="review-user-info">
                    <div className="review-user-avatar">
                      {review.userName?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="review-user-details">
                      <div className="review-user-name">
                        {review.userName || "Người dùng"}
                      </div>
                      <div className="review-date">
                        {new Date(review.createdAt).toLocaleDateString("vi-VN", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="review-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`review-star ${
                          star <= review.rating ? "filled" : "empty"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {review.comment && (
                  <div className="review-comment">{review.comment}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
