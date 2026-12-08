import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { FaShoppingCart } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProductSection({ categorySlug, categoryName, limit = 4 }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/public/products/category/${categorySlug}`);
        const allProducts = Array.isArray(res.data) ? res.data : [];
        // Lấy tối đa limit sản phẩm
        setProducts(allProducts.slice(0, limit));
      } catch (err) {
        console.error(`❌ Lỗi khi tải sản phẩm ${categoryName}:`, err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug, limit]);

  // Hàm thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.warning("⚠️ Bạn cần đăng nhập để thêm vào giỏ!", {
        position: "top-right",
        autoClose: 2000,
      });
      window.dispatchEvent(new Event("openLoginForm"));
      return;
    }

    if (!product.price || product.price <= 0) {
      toast.info("ℹ️ Sản phẩm này cần liên hệ để đặt hàng!", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    const cartKey = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const exist = cart.find((item) => item.id === product._id);

    if (exist) {
      exist.quantity += 1;
    } else {
      cart.push({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success(`🛒 Đã thêm ${product.name} vào giỏ hàng!`, {
      position: "top-right",
      autoClose: 1500,
      theme: "colored",
    });
  };

  if (loading) {
    return (
      <div className="product-section">
        <div className="section-header">
          <h2 className="section-title">{categoryName}</h2>
        </div>
        <div className="loading-products">Đang tải sản phẩm...</div>
      </div>
    );
  }

  if (products.length === 0) {
    return null; // Không hiển thị section nếu không có sản phẩm
  }

  return (
    <div className="product-section">
      <ToastContainer />
      <div className="section-header">
        <h2 className="section-title">{categoryName}</h2>
        <Link to={`/category/${categorySlug}`} className="view-all-btn">
          Xem tất cả &gt;
        </Link>
      </div>
      <div className="products-grid-home">
        {products.map((p) => (
          <div key={p._id} className="product-card-home">
            <Link
              to={`/product/${p._id}`}
              className="product-link"
            >
              <div className="product-image-wrapper">
                <img
                  src={productImage(p.image, p.name)} onError={(e) => productImageError(e, p.name)}
                  alt={p.name}
                  className="product-image-home"
                />
              </div>
              <div className="product-info-home">
                <h3 className="product-name-home">{p.name}</h3>
              </div>
            </Link>
            <div className="product-price-cart-row">
              <p className="product-price-home">
                {(() => {
                  if (p.price !== undefined && p.price !== null) {
                    const priceNum =
                      typeof p.price === "number" ? p.price : Number(p.price);
                    if (!isNaN(priceNum) && priceNum > 0) {
                      return `${priceNum.toLocaleString("vi-VN")}₫`;
                    }
                  }
                  return "Liên hệ";
                })()}
              </p>
              <button
                className="cart-btn-inline"
                onClick={(e) => handleAddToCart(e, p)}
                title="Thêm vào giỏ hàng"
              >
                <FaShoppingCart />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

