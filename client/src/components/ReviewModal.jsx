import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import { FaTimes, FaStar } from "react-icons/fa";
import "./ReviewModal.css";

export default function ReviewModal({ isOpen, onClose, product, orderId, userId, onReviewSubmitted, existingReview = null }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [checking, setChecking] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  const [reviewId, setReviewId] = useState(null);

  useEffect(() => {
    if (isOpen && product && orderId && userId) {
      if (existingReview) {
        // Edit mode - load existing review
        setIsEditMode(true);
        setReviewId(existingReview._id);
        setRating(existingReview.rating || 0);
        setComment(existingReview.comment || "");
        setCanReview(true);
        setChecking(false);
      } else {
        // Create mode - check permission
        setIsEditMode(false);
        setReviewId(null);
        setRating(0);
        setComment("");
        checkCanReview();
      }
    }
  }, [isOpen, product, orderId, userId, existingReview]);

  const checkCanReview = async () => {
    try {
      setChecking(true);
      const res = await api.get("/reviews/check", {
        params: {
          userId,
          productId: product._id,
          orderId,
        },
      });
      setCanReview(res.data.canReview);
      if (!res.data.canReview) {
        toast.warning(res.data.reason || "Không thể đánh giá sản phẩm này", {
          position: "top-right",
        });
      }
    } catch (err) {
      console.error("❌ Error checking review permission:", err);
      setCanReview(false);
      toast.error("Lỗi khi kiểm tra quyền đánh giá", {
        position: "top-right",
      });
    } finally {
      setChecking(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      toast.warning("⚠️ Vui lòng chọn số sao đánh giá", {
        position: "top-right",
      });
      return;
    }

    if (!canReview) {
      toast.error("Bạn không thể đánh giá sản phẩm này", {
        position: "top-right",
      });
      return;
    }

    try {
      setSubmitting(true);
      const userData = JSON.parse(localStorage.getItem("user") || "{}");

      const reviewData = {
        userId,
        productId: product._id,
        orderId,
        rating,
        comment: comment.trim(),
        userName: userData.name || "Người dùng",
        userEmail: userData.email || "",
      };

      if (isEditMode && reviewId) {
        // Update existing review
        await api.put(`/reviews/${reviewId}`, {
          userId,
          rating,
          comment: comment.trim(),
        });

        toast.success("✅ Cập nhật đánh giá thành công!", {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        // Create new review
        await api.post("/reviews", reviewData);

        toast.success("✅ Đánh giá thành công! Cảm ơn bạn đã đánh giá sản phẩm.", {
          position: "top-right",
          autoClose: 3000,
        });
      }

      // Reset form
      setRating(0);
      setHoverRating(0);
      setComment("");
      setCanReview(false);
      setIsEditMode(false);
      setReviewId(null);

      // Callback để refresh data
      if (onReviewSubmitted) {
        onReviewSubmitted();
      }

      onClose();
    } catch (err) {
      console.error("❌ Error submitting review:", err);
      toast.error(
        err.response?.data?.message || "Lỗi khi gửi đánh giá. Vui lòng thử lại.",
        {
          position: "top-right",
        }
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="review-modal-overlay" onClick={onClose}>
      <div className="review-modal" onClick={(e) => e.stopPropagation()}>
        <button className="review-modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <h2 className="review-modal-title">
          {isEditMode ? "✏️ Chỉnh sửa đánh giá" : "⭐ Đánh giá sản phẩm"}
        </h2>

        {product && (
          <div className="review-product-info">
            <img
              src={product.image || "/default-product.png"}
              alt={product.name}
              className="review-product-image"
            />
            <div className="review-product-details">
              <h3 className="review-product-name">{product.name}</h3>
              {product.brand && (
                <p className="review-product-brand">Thương hiệu: {product.brand}</p>
              )}
            </div>
          </div>
        )}

        {checking ? (
          <div className="review-checking">
            <div className="review-spinner"></div>
            <p>Đang kiểm tra...</p>
          </div>
        ) : !canReview ? (
          <div className="review-error-message">
            <p>⚠️ Bạn không thể đánh giá sản phẩm này.</p>
            <p className="review-error-reason">
              Có thể bạn đã đánh giá sản phẩm này trong đơn hàng này rồi hoặc đơn hàng chưa được giao thành công.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="review-form">
            <div className="review-rating-section">
              <label className="review-label">Đánh giá của bạn *</label>
              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`review-star-btn ${
                      star <= (hoverRating || rating) ? "active" : ""
                    }`}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    disabled={submitting}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="review-rating-text">
                  {rating === 1 && "Rất không hài lòng"}
                  {rating === 2 && "Không hài lòng"}
                  {rating === 3 && "Bình thường"}
                  {rating === 4 && "Hài lòng"}
                  {rating === 5 && "Rất hài lòng"}
                </p>
              )}
            </div>

            <div className="review-comment-section">
              <label htmlFor="review-comment" className="review-label">
                Nhận xét của bạn (tùy chọn)
              </label>
              <textarea
                id="review-comment"
                className="review-comment-input"
                rows="5"
                placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                disabled={submitting}
                maxLength={500}
              />
              <div className="review-comment-counter">
                {comment.length}/500 ký tự
              </div>
            </div>

            <div className="review-modal-actions">
              <button
                type="button"
                className="review-cancel-btn"
                onClick={onClose}
                disabled={submitting}
              >
                Hủy
              </button>
              <button
                type="submit"
                className="review-submit-btn"
                disabled={submitting || rating === 0}
              >
                {submitting 
                  ? (isEditMode ? "Đang cập nhật..." : "Đang gửi...") 
                  : (isEditMode ? "Cập nhật đánh giá" : "Gửi đánh giá")
                }
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

