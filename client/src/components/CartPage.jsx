import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [userId, setUserId] = useState("guest");
  const navigate = useNavigate(); // ✅ Dùng navigate

  // 🧩 Lấy userId khi load trang
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const id = user ? user.id : "guest";
    setUserId(id);
  }, []);

  // 🛒 Hàm load giỏ hàng theo user
  const loadCart = (uid) => {
    const storedCart = JSON.parse(localStorage.getItem(`cart_${uid}`)) || [];
    setCart(Array.isArray(storedCart) ? storedCart : []);
  };

  // 🔄 Khi user đổi (đăng nhập / đăng xuất)
  useEffect(() => {
    const handleUserChange = () => {
      const newUser = JSON.parse(localStorage.getItem("user"));
      const newId = newUser ? newUser.id : "guest";
      setUserId(newId);
      loadCart(newId);
    };

    window.addEventListener("userChanged", handleUserChange);
    return () => window.removeEventListener("userChanged", handleUserChange);
  }, []);

  // 🛒 Khi userId đổi → tải giỏ hàng
  useEffect(() => {
    loadCart(userId);
  }, [userId]);

  // 🔁 Khi giỏ hàng thay đổi ở nơi khác → reload
  useEffect(() => {
    const handleCartUpdated = () => loadCart(userId);
    window.addEventListener("cartUpdated", handleCartUpdated);
    return () => window.removeEventListener("cartUpdated", handleCartUpdated);
  }, [userId]);

  // 🔄 Cập nhật giỏ hàng
  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem(`cart_${userId}`, JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // ➕ Tăng số lượng
  const increaseQuantity = (id) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(newCart);
  };

  // ➖ Giảm số lượng
  const decreaseQuantity = (id) => {
    const newCart = cart
      .map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(newCart);
  };

  // ❌ Xóa sản phẩm
  const removeItem = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  // 💰 Tổng tiền
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 🛍 Khi giỏ hàng trống
  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>🛒 Giỏ hàng trống</h2>
        <p>Hãy thêm sản phẩm vào giỏ để tiếp tục mua sắm!</p>
      </div>
    );
  }

  // 🧾 Khi có sản phẩm
  return (
    <div className="cart-page">
      <h2 className="cart-title">🛍 Giỏ hàng của bạn</h2>

      {/* Desktop Table */}
      <div className="cart-table-wrapper">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Tổng</th>
              <th>Xóa</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="cart-item-product">
                    <img
                      src={productImage(item.image, item.name)} onError={(e) => productImageError(e, item.name)}
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <span className="cart-item-name">{item.name}</span>
                  </div>
                </td>
                <td className="cart-item-price">
                  {item.price.toLocaleString()} ₫
                </td>
                <td>
                  <div className="cart-quantity-controls">
                    <button
                      className="cart-quantity-btn"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <span className="cart-quantity-value">{item.quantity}</span>
                    <button
                      className="cart-quantity-btn"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="cart-item-price">
                  {(item.price * item.quantity).toLocaleString()} ₫
                </td>
                <td>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Items */}
      <div className="cart-mobile-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-mobile-item">
            <div className="cart-mobile-header">
              <img
                src={productImage(item.image, item.name)} onError={(e) => productImageError(e, item.name)}
                alt={item.name}
                className="cart-mobile-image"
              />
              <div className="cart-mobile-info">
                <div className="cart-mobile-name">{item.name}</div>
                <div className="cart-mobile-price">
                  {item.price.toLocaleString()} ₫
                </div>
              </div>
            </div>
            <div className="cart-mobile-controls">
              <div className="cart-mobile-quantity">
                <button
                  className="cart-quantity-btn"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  -
                </button>
                <span className="cart-quantity-value">{item.quantity}</span>
                <button
                  className="cart-quantity-btn"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
              </div>
              <div>
                <div className="cart-mobile-total">
                  Tổng: {(item.price * item.quantity).toLocaleString()} ₫
                </div>
                <button
                  className="cart-remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tổng tiền */}
      <div className="cart-total">
        Tổng cộng: {totalPrice.toLocaleString()} ₫
      </div>

      <div className="cart-checkout-btn-wrapper">
        <button
          className="cart-checkout-btn"
          onClick={() => {
            if (cart.length > 0) {
              navigate("/checkout");
            } else {
              alert("Giỏ hàng trống!");
            }
          }}
        >
          Thanh toán
        </button>
      </div>
    </div>
  );
}
