import { productImage, productImageError } from "../utils/productImage";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { FaShoppingCart } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GiaCongCafePage from "./GiaCongCafePage";
import ConsultingTeamPage from "./ConsultingTeamPage";
import FastDeliveryPage from "./FastDeliveryPage";

export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);

  const categoryMap = {
    "ca-phe-tien-loi": "Cà Phê Tiện Lợi",
    "ca-phe-truyen-thong": "Cà Phê Truyền Thống",
    "ca-phe-nguyen-chat": "Cà Phê Nguyên Chất",
    "gia-cong-ca-phe": "Gia Công Cà Phê",
    "thu-mua": "Thu Mua Cafe Theo Yêu Cầu",
    "doi-ngu-tu-van": "Đội Ngũ Tư Vấn Chuyên Nghiệp",
    "giao-hang-nhanh": "Giao Hàng Nhanh Chóng",
  };

  useEffect(() => {
    const specialPages = ["gia-cong-ca-phe", "doi-ngu-tu-van", "giao-hang-nhanh"];
    if (slug && !specialPages.includes(slug)) {
      api
        .get(`/public/products/category/${slug}`)
        .then((res) => {
          console.log("✅ Products loaded:", res.data?.length);
          setProducts(res.data || []);
        })
        .catch((err) => {
          console.error("❌ Lỗi khi tải sản phẩm:", err);
          setProducts([]);
        });
    }
  }, [slug]);

  // Hàm thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (e, product) => {
    e.preventDefault(); // Ngăn chặn navigation khi click vào icon giỏ hàng
    e.stopPropagation(); // Ngăn chặn event bubbling

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.warning("⚠️ Bạn cần đăng nhập để thêm vào giỏ!", { 
        position: "top-right",
        autoClose: 2000
      });
      window.dispatchEvent(new Event("openLoginForm"));
      return;
    }

    // Kiểm tra giá sản phẩm
    if (!product.price || product.price <= 0) {
      toast.info("ℹ️ Sản phẩm này cần liên hệ để đặt hàng!", {
        position: "top-right",
        autoClose: 2000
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

  // Special pages that don't need padding
  if (slug === "gia-cong-ca-phe" || slug === "doi-ngu-tu-van" || slug === "giao-hang-nhanh") {
    if (slug === "gia-cong-ca-phe") return <GiaCongCafePage />;
    if (slug === "doi-ngu-tu-van") return <ConsultingTeamPage />;
    if (slug === "giao-hang-nhanh") return <FastDeliveryPage />;
  }

  return (
    <div style={{ padding: "30px" }}>
      <ToastContainer />
      <h2
        style={{
          marginBottom: "25px",
          textTransform: "capitalize",
          fontWeight: "700",
          fontSize: "24px",
        }}
      >
        {categoryMap[slug] || slug?.replace(/-/g, " ")}
      </h2>

      {products.length === 0 ? (
        <p>Chưa có sản phẩm nào trong danh mục này.</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              {/* ✅ Bọc link quanh ảnh + thông tin để click xem chi tiết */}
              <Link
                to={`/product/${p._id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Ảnh */}
                {(
                  <div className="image-wrapper">
                    <img
                      src={productImage(p.image, p.name)} onError={(e) => productImageError(e, p.name)}
                      alt={p.name}
                      className="product-image"
                    />
                  </div>
                )}

                {/* Thông tin */}
                <div className="info-wrapper">
                  <div className="product-info">
                    <h3 className="product-name">{p.name}</h3>
                    {p.weight && (
                      <p className="product-weight">{p.weight}</p>
                    )}
                    <p className="product-price">
                      {(() => {
                        if (p.price !== undefined && p.price !== null) {
                          const priceNum = typeof p.price === 'number' ? p.price : Number(p.price);
                          if (!isNaN(priceNum) && priceNum > 0) {
                            return `${priceNum.toLocaleString('vi-VN')}₫`;
                          }
                        }
                        return 'Liên hệ';
                      })()}
                    </p>
                  </div>
                </div>
              </Link>

              {/* Nút giỏ hàng để ngoài link */}
              <button 
                className="cart-icon"
                onClick={(e) => handleAddToCart(e, p)}
                title="Thêm vào giỏ hàng"
              >
                <FaShoppingCart />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ✅ CSS */}
      <style>
        {`
.products-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  justify-items: center;
  align-items: stretch;
}

/* CARD */
.product-card {
  width: 100%;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 14px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  overflow: visible;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 470px;
  height: auto;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
}

/* ẢNH */
.image-wrapper {
  background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 280px; /* tăng nhẹ chiều cao ảnh */
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
  
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

/* THÔNG TIN */
.info-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 14px 18px 18px;
  flex-grow: 1;
  min-height: 120px;
}

.product-info {
  text-align: left;
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-name {
  font-size: 15px;
  font-weight: 600;
  color: #222;
  margin-bottom: 4px;
  line-height: 1.35;
  min-height: 36px;
  display: block;
}

.product-weight {
  font-size: 13px;
  color: #777;
  margin-bottom: 4px;
  display: block;
}

.product-price {
  font-size: 22px;
  font-weight: 700;
  color: #c10e0e !important;
  margin: 8px 0 0 0 !important;
  line-height: 1.4;
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
}

/* GIỎ HÀNG */
.cart-icon {
  background: #e53935;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
  position: absolute;
  bottom: 16px;
  right: 18px;
}

.cart-icon:hover {
  transform: scale(1.1);
  background: #c62828;
}

/* RESPONSIVE */
@media (max-width: 1400px) {
  .products-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 1100px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .product-card {
    min-height: 430px;
    height: auto;
  }
  .image-wrapper {
    height: 250px;
  }
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .product-card {
    min-height: 390px;
    height: auto;
  }
  .image-wrapper {
    height: 230px;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  .product-card {
    min-height: auto;
    height: auto;
  }
}
        `}
      </style>
    </div>
  );
}
