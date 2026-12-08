import { productImage, productImageError } from "../utils/productImage";
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../api/axios";
import { GoogleLogin } from "@react-oauth/google";

export default function Header() {
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [passwordValidity, setPasswordValidity] = useState({
    length: false,
    firstUpper: false,
    specialChar: false,
    digit: false,
  });
  const [showProductMenu, setShowProductMenu] = useState(false);
  const [showServiceMenu, setShowServiceMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const searchTimeoutRef = useRef(null);
  const searchRef = useRef(null);

  const formRef = useRef(null);
  const navigate = useNavigate();

  // 🧩 Load user từ localStorage khi khởi động
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (storedUser && token) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, []);

  // 🧮 Cập nhật giỏ hàng theo từng user
  useEffect(() => {
    const updateCartCount = () => {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      const cartKey = currentUser?.id ? `cart_${currentUser.id}` : "cart_guest";
      const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

      if (!Array.isArray(cart)) return setCartCount(0);
      const total = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
      setCartCount(total);
    };

    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, [user]);

  // 🧩 Khi đổi user → reload lại giỏ hàng
  useEffect(() => {
    const handleUserChanged = () => {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      setUser(currentUser);
      setTimeout(() => {
        window.dispatchEvent(new Event("cartUpdated"));
      }, 200);
    };
    window.addEventListener("userChanged", handleUserChanged);
    return () => window.removeEventListener("userChanged", handleUserChanged);
  }, []);

  // 🧩 Mở form đăng nhập khi có yêu cầu
useEffect(() => {
  const handleOpenLogin = () => {
    setActiveTab("login");
    setShowAuthForm(true);
  };

  window.addEventListener("openLoginForm", handleOpenLogin);

  return () => {
    window.removeEventListener("openLoginForm", handleOpenLogin);
  };
}, []);

  // 🧱 Reset form khi popup đóng
  useEffect(() => {
    if (!showAuthForm) {
      setLoginData({ email: "", password: "" });
      setRegisterData({ name: "", email: "", password: "", phone: "" });
      setPasswordValidity({
        length: false,
        firstUpper: false,
        specialChar: false,
        digit: false,
      });
    }
  }, [showAuthForm]);

  // 🧩 Đóng popup khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        setShowAuthForm(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔍 Tìm kiếm sản phẩm
  const handleSearch = async (query) => {
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    setIsSearching(true);
    try {
      const encodedQuery = encodeURIComponent(query.trim());
      const res = await api.get(
        `/public/products/search/${encodedQuery}`
      );
      setSearchResults(Array.isArray(res.data) ? res.data : []);
      setShowSearchResults(true);
    } catch (err) {
      console.error("❌ Lỗi tìm kiếm:", err);
      setSearchResults([]);
      setShowSearchResults(false);
    } finally {
      setIsSearching(false);
    }
  };

  // 🔍 Debounce search
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (value.trim().length >= 2) {
      searchTimeoutRef.current = setTimeout(() => {
        handleSearch(value);
      }, 300);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  // 🛒 Thêm sản phẩm vào giỏ hàng từ kết quả tìm kiếm
  const handleAddToCartFromSearch = (e, product) => {
    e.preventDefault();
    e.stopPropagation();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("⚠️ Bạn cần đăng nhập để thêm vào giỏ!");
      setShowAuthForm(true);
      setActiveTab("login");
      return;
    }

    if (!product.price || product.price <= 0) {
      alert("ℹ️ Sản phẩm này cần liên hệ để đặt hàng!");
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
    setShowSearchResults(false);
    setSearchQuery("");
    alert(`🛒 Đã thêm ${product.name} vào giỏ hàng!`);
  };

  // 🧹 Cleanup timeout khi unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // 🧩 Đăng nhập
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", loginData);
      let { user: userData, token } = res.data;

      const userWithId = { ...userData, id: userData.id || userData._id };

      localStorage.setItem("user", JSON.stringify(userWithId));
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      setUser(userWithId);
      setShowAuthForm(false);
      navigate(userWithId.role === "admin" ? "/admin/dashboard" : "/");

      window.dispatchEvent(new Event("userChanged"));
      setTimeout(() => {
        window.dispatchEvent(new Event("cartUpdated"));
      }, 200);
    } catch (err) {
      alert(err.response?.data?.message || "Đăng nhập thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  // 🧩 Kiểm tra mật khẩu khi đăng ký
  const handlePasswordChange = (password) => {
    setRegisterData({ ...registerData, password });
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
    const digitRegex = /\d/;
    const firstChar = password[0];
    setPasswordValidity({
      length: password.length >= 6,
      firstUpper: firstChar && firstChar === firstChar.toUpperCase(),
      specialChar: specialCharRegex.test(password),
      digit: digitRegex.test(password),
    });
  };

  // 🧩 Đăng ký
  const handleRegister = async (e) => {
    e.preventDefault();
    const { length, firstUpper, specialChar, digit } = passwordValidity;
    if (!length || !firstUpper || !specialChar || !digit)
      return alert("Mật khẩu chưa đúng yêu cầu");
    try {
      await axios.post("http://localhost:5000/api/auth/register", registerData);
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      setActiveTab("login");
      setLoginData({ email: registerData.email, password: "" });
      setShowAuthForm(true);
    } catch (err) {
      alert(err.response?.data?.message || "Đăng ký thất bại");
    }
  };

  // 🧩 Đăng xuất (✅ KHÔNG XOÁ GIỎ HÀNG)
  const handleLogout = () => {
    // ❌ KHÔNG xoá cart để giữ lại giỏ hàng người dùng
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];

    setUser(null);
    setCartCount(0);
    alert("Bạn đã đăng xuất thành công");

    window.dispatchEvent(new Event("userChanged"));
    setTimeout(() => {
      window.dispatchEvent(new Event("cartUpdated"));
    }, 200);

    navigate("/");
  };

  // 🧩 Đăng nhập Google
  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential)
      return alert("Đăng nhập Google thất bại");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/oauth-login", {
        token: credentialResponse.credential,
      });
      let { user: userData, token } = res.data;

      const userWithId = { ...userData, id: userData.id || userData._id };

      localStorage.setItem("user", JSON.stringify(userWithId));
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      setUser(userWithId);
      setShowAuthForm(false);
      navigate(userWithId.role === "admin" ? "/admin/dashboard" : "/");

      window.dispatchEvent(new Event("userChanged"));
      setTimeout(() => {
        window.dispatchEvent(new Event("cartUpdated"));
      }, 200);
    } catch (err) {
      console.error("Google login error:", err);
      alert("Đăng nhập Google thất bại");
    }
  };

  // ==============================
  // 🖼️ Giao diện Header
  // ==============================
  return (
    <header className="header">
      <button 
        className="mobile-menu-toggle"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <div className="logo">
        <Link to="/" style={{ textDecoration: "none", color: "white" }}>
          <img className="deli-header-logo" src="/deli/logo.svg" alt="DeliCoffee" />
        </Link>
      </div>

      <div className="search-container" ref={searchRef}>
        <input
          className="search"
          type="text"
          placeholder="Bạn cần tìm..."
          value={searchQuery}
          onChange={handleSearchChange}
          onFocus={() => {
            if (searchResults.length > 0) setShowSearchResults(true);
          }}
        />
        {showSearchResults && (
          <div className="search-results-dropdown">
            {isSearching ? (
              <div className="search-loading">🔍 Đang tìm kiếm...</div>
            ) : searchResults.length > 0 ? (
              <>
                <div className="search-results-header">
                  Tìm thấy {searchResults.length} sản phẩm
                </div>
                <div className="search-results-list">
                  {searchResults.map((product) => (
                    <div
                      key={product._id}
                      className="search-result-item"
                      onClick={() => {
                        navigate(`/product/${product._id}`);
                        setShowSearchResults(false);
                        setSearchQuery("");
                      }}
                    >
                      <img
                        src={productImage(product.image, product.name)} onError={(e) => productImageError(e, product.name)}
                        alt={product.name}
                        className="search-result-image"
                      />
                      <div className="search-result-info">
                        <div className="search-result-name">{product.name}</div>
                        <div className="search-result-price">
                          {new Intl.NumberFormat("vi-VN").format(product.price || 0)} đ
                        </div>
                      </div>
                      <button
                        className="search-result-add-cart"
                        onClick={(e) => handleAddToCartFromSearch(e, product)}
                        title="Thêm vào giỏ hàng"
                      >
                        🛒
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : searchQuery.trim().length >= 2 ? (
              <div className="search-no-results">
                Không tìm thấy sản phẩm nào
              </div>
            ) : null}
          </div>
        )}
      </div>

      <nav className={`menu ${showMobileMenu ? 'mobile-menu-open' : ''}`}>
        <Link to="/" onClick={() => setShowMobileMenu(false)}>Trang chủ</Link>
        <Link to="/about" onClick={() => setShowMobileMenu(false)}>Giới thiệu</Link>

        <div
          className="menu-item-dropdown"
          onMouseEnter={() => setShowServiceMenu(true)}
          onMouseLeave={() => setShowServiceMenu(false)}
          onClick={() => setShowServiceMenu(!showServiceMenu)}
        >
          <span className="menu-link">Dịch vụ ▾</span>
          {(showServiceMenu || showMobileMenu) && (
            <div className="dropdown-menu">
              <Link to="/category/gia-cong-ca-phe" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Gia Công Cà Phê
              </Link>
              <Link to="/category/thu-mua-ca-phe" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Thu Mua Cà Phê Theo Yêu Cầu
              </Link> 
              <Link to="/category/cho-thue-farm-trong-ca-phe" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Cho Thuê Farm Trồng Cà Phê
              </Link>
            </div>
          )}
        </div>

        <div
          className="menu-item-dropdown"
          onMouseEnter={() => setShowProductMenu(true)}
          onMouseLeave={() => setShowProductMenu(false)}
          onClick={() => setShowProductMenu(!showProductMenu)}
        >
          <span className="menu-link">Sản phẩm ▾</span>
          {(showProductMenu || showMobileMenu) && (
            <div className="dropdown-menu">
              <Link to="/category/ca-phe-nguyen-chat" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Cà Phê Nguyên Chất
              </Link>
              <Link to="/category/ca-phe-tien-loi" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Cà Phê Tiện Lợi
              </Link>
              <Link to="/category/ca-phe-truyen-thong" className="dropdown-item" onClick={() => setShowMobileMenu(false)}>
                Cà Phê Truyền Thống
              </Link>
            </div>
          )}
        </div>

        <Link to="/blog" onClick={() => setShowMobileMenu(false)}>Blog</Link>
        <Link to="/contact" onClick={() => setShowMobileMenu(false)}>Liên hệ</Link>
      </nav>

      <div className="user-actions">
        <Link to="/orders" className="user-link">Đơn hàng</Link>
       

        {!user ? (
          <div className="account-form-container" ref={formRef}>
            <span
              className="user-link account-toggle"
              onClick={(e) => {
                e.stopPropagation();
                setShowAuthForm(!showAuthForm);
              }}
            >
              👤 Tài khoản
            </span>

            {showAuthForm && (
              <div className="auth-form">
                <div className="auth-tabs">
                  <button
                    className={activeTab === "login" ? "active" : ""}
                    onClick={() => setActiveTab("login")}
                  >
                    Đăng nhập
                  </button>
                  <button
                    className={activeTab === "register" ? "active" : ""}
                    onClick={() => setActiveTab("register")}
                  >
                    Đăng ký
                  </button>
                </div>

                {activeTab === "login" ? (
                  <form className="form-content" onSubmit={handleLogin}>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={loginData.email}
                        onChange={(e) =>
                          setLoginData({ ...loginData, email: e.target.value })
                        }
                        placeholder="Nhập email của bạn"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Mật khẩu</label>
                      <input
                        type="password"
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({ ...loginData, password: e.target.value })
                        }
                        placeholder="Nhập mật khẩu"
                        required
                      />
                    </div>
                    <button type="submit" className="btn-submit" disabled={isLoading}>
                      {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </button>
                    <div className="social-login">
                      {typeof window !== "undefined" && window.GOOGLE_LOGIN_ENABLED ? (
                        <GoogleLogin
                          onSuccess={handleGoogleSuccess}
                          onError={() => alert("Đăng nhập Google thất bại")}
                        />
                      ) : null}
                    </div>
                  </form>
                ) : (
                  <form className="form-content" onSubmit={handleRegister}>
                    <div className="form-group">
                      <label>Họ và tên</label>
                      <input
                        type="text"
                        value={registerData.name}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, name: e.target.value })
                        }
                        placeholder="Nhập họ và tên đầy đủ"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={registerData.email}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, email: e.target.value })
                        }
                        placeholder="Nhập email của bạn"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Số điện thoại</label>
                      <input
                        type="tel"
                        value={registerData.phone}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, phone: e.target.value })
                        }
                        placeholder="Nhập số điện thoại"
                        required
                        pattern="[0-9]{10,11}"
                      />
                    </div>
                    <div className="form-group">
                      <label>Mật khẩu</label>
                      <input
                        type="password"
                        value={registerData.password}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        placeholder="Tạo mật khẩu mạnh"
                        required
                      />
                      <div className="password-requirements">
                        <ul>
                          <li className={passwordValidity.firstUpper ? "valid" : "invalid"}>
                            Bắt đầu bằng chữ hoa
                          </li>
                          <li className={passwordValidity.specialChar ? "valid" : "invalid"}>
                            Có ít nhất 1 ký tự đặc biệt
                          </li>
                          <li className={passwordValidity.digit ? "valid" : "invalid"}>
                            Có ít nhất 1 chữ số
                          </li>
                          <li className={passwordValidity.length ? "valid" : "invalid"}>
                            Độ dài ≥ 6 ký tự
                          </li>
                        </ul>
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      className="btn-submit"
                      disabled={!passwordValidity.length || !passwordValidity.firstUpper || !passwordValidity.specialChar || !passwordValidity.digit}
                    >
                      Đăng ký
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
            {user.role === "admin" && (
              <Link to="/admin/dashboard" className="user-link">
                ⚙️ Quản trị
              </Link>
            )}
            <span className="user-link account-toggle" onClick={handleLogout}>
              👤 {user.name} | Đăng xuất
            </span>
          </>
        )}

        {/* 🛒 Giỏ hàng riêng từng user */}
        <Link to="/cart" className="user-link">
          🛒 Giỏ hàng ({cartCount})
        </Link>
      </div>
    </header>
  );
}
