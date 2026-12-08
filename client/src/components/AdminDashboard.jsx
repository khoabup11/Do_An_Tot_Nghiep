import { productImage, productImageError } from "../utils/productImage";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("dashboard");

  // --- User ---
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);

  // --- Product ---
  const [products, setProducts] = useState([]);
  const [updatingProductId, setUpdatingProductId] = useState(null);
  const [newProduct, setNewProduct] = useState({
    productCode: "",
    name: "",
    brand: "",
    price: "",
    description: "",
    category: "",
    weight: "",
    image: "",
    inStock: true,
  });
  const [editingProductId, setEditingProductId] = useState(null);
  const [editData, setEditData] = useState({});

  // --- Processing ---
  const [processings, setProcessings] = useState([]);
  const [updatingProcessingId, setUpdatingProcessingId] = useState(null);
  const [newProcessing, setNewProcessing] = useState({
    name: "",
    method: "",
    description: "",
    status: "pending",
  });
  const [editingProcessingId, setEditingProcessingId] = useState(null);
  const [processingEditData, setProcessingEditData] = useState({});

  // --- Orders ---
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [orderEditData, setOrderEditData] = useState({});
  const [editingOrderInfoId, setEditingOrderInfoId] = useState(null);
  const [orderInfoEditData, setOrderInfoEditData] = useState({});
  const [deletingOrderId, setDeletingOrderId] = useState(null);

  // --- Logout ---
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };
// --- Purchases ---
const [purchases, setPurchases] = useState([]);
const [editingPurchaseId, setEditingPurchaseId] = useState(null);
const [purchaseEditData, setPurchaseEditData] = useState({});
const [newPurchase, setNewPurchase] = useState({
  name: "",
  weight: "",
  quality: "",
  price: "",
  type: "tươi",
});

  // --- Promo Codes ---
  const [promoCodes, setPromoCodes] = useState([]);
  const [loadingPromoCodes, setLoadingPromoCodes] = useState(false);
  const [editingPromoCodeId, setEditingPromoCodeId] = useState(null);
  const [promoCodeEditData, setPromoCodeEditData] = useState({});
  const [newPromoCode, setNewPromoCode] = useState({
    code: "",
    description: "",
    discountType: "percentage",
    discountValue: "",
    minOrderAmount: "",
    maxDiscountAmount: "",
    startDate: "",
    endDate: "",
    usageLimit: "",
    isActive: true,
  });

  // --- Blog ---
  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogEditData, setBlogEditData] = useState({});
  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    excerpt: "",
    author: "Admin",
    image: "",
    category: "tin-tuc",
    tags: "",
    isPublished: false,
    featured: false,
  });

  // --- Reviews ---
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // Fetch Reviews
  const fetchReviews = async () => {
    try {
      setLoadingReviews(true);
      const res = await axios.get("http://localhost:5000/api/admin/reviews", {
        headers: tokenHeader(),
      });
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy reviews:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
      setReviews([]);
    } finally {
      setLoadingReviews(false);
    }
  };

  // Xóa review (admin)
  const handleDeleteReviewAdmin = async (reviewId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa đánh giá này không? Hành động này không thể hoàn tác.")) {
      return;
    }

    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      await axios.delete(`http://localhost:5000/api/reviews/${reviewId}`, {
        headers: tokenHeader(),
        data: { userId: userData?.id, isAdmin: true },
      });

      // Xóa review khỏi danh sách
      setReviews(reviews.filter((review) => review._id !== reviewId));

      alert("✅ Xóa đánh giá thành công!");
    } catch (err) {
      console.error("❌ Error deleting review:", err);
      alert(err.response?.data?.message || "Lỗi khi xóa đánh giá");
    }
  };

  // --- Revenue Stats ---
  const [revenueStats, setRevenueStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [monthStats, setMonthStats] = useState(null);
  const [loadingMonthStats, setLoadingMonthStats] = useState(false);
  const [monthlyRevenue, setMonthlyRevenue] = useState(null);
  const [loadingMonthlyRevenue, setLoadingMonthlyRevenue] = useState(false);

// Fetch
const fetchPurchases = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/admin/purchases", {
      headers: tokenHeader(),
    });
    setPurchases(Array.isArray(res.data) ? res.data : []);
  } catch (err) {
    console.error("❌ Lỗi khi lấy purchases:", err);
  }
};

const handleAddPurchase = async (e) => {
  e.preventDefault();
  try {
    const payload = {
      ...newPurchase,
      // Không parse weight nữa, giữ nguyên chuỗi
      price: parseFloat(newPurchase.price),
    };

    const res = await axios.post(
      "http://localhost:5000/api/admin/purchases",
      payload,
      { headers: tokenHeader() }
    );

    setPurchases([...purchases, res.data]);
    setNewPurchase({ name: "", weight: "", quality: "", price: "", type: "tươi" });
  } catch (err) {
    alert(err?.response?.data?.message || err.message);
  }
};



// Update
const handleUpdatePurchase = async () => {
  if (!editingPurchaseId) return;
  try {
    const res = await axios.patch(
      `http://localhost:5000/api/admin/purchases/${editingPurchaseId}`,
      purchaseEditData,
      { headers: tokenHeader() }
    );
    setPurchases(purchases.map((p) => (p._id === editingPurchaseId ? res.data : p)));
    setEditingPurchaseId(null);
  } catch (err) {
    alert(err?.response?.data?.message || err.message);
  }
};

// Delete
const handleDeletePurchase = async (id) => {
  if (!window.confirm("Xóa thu mua này?")) return;
  try {
    await axios.delete(`http://localhost:5000/api/admin/purchases/${id}`, {
      headers: tokenHeader(),
    });
    setPurchases(purchases.filter((p) => p._id !== id));
  } catch (err) {
    alert(err?.response?.data?.message || err.message);
  }
};

  // ================== TOKEN HEADER ==================
  const tokenHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  // ================== FETCH FUNCTIONS ==================
  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: tokenHeader(),
      });
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy user:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/orders", {
        headers: tokenHeader(),
      });
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy đơn hàng:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/products", {
        headers: tokenHeader(),
      });
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy product:", err);
    }
  };

  const fetchProcessings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/processings", {
        headers: tokenHeader(),
      });
      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.data)
        ? res.data.data
        : [];
      setProcessings(data);
    } catch (err) {
      console.error("❌ Lỗi khi lấy processing:", err);
      setProcessings([]);
    }
  };

  const fetchPromoCodes = async () => {
    setLoadingPromoCodes(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/promo-codes", {
        headers: tokenHeader(),
      });
      setPromoCodes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy promo codes:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingPromoCodes(false);
    }
  };

  const fetchBlogs = async () => {
    setLoadingBlogs(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/blogs", {
        headers: tokenHeader(),
      });
      setBlogs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("❌ Lỗi khi lấy blogs:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingBlogs(false);
    }
  };

  const fetchRevenueStats = async () => {
    setLoadingStats(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/revenue/stats", {
        headers: tokenHeader(),
      });
      setRevenueStats(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi lấy thống kê thu nhập:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchMonthStats = async (year, month) => {
    setLoadingMonthStats(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/revenue/stats/month", {
        headers: tokenHeader(),
        params: { year, month },
      });
      setMonthStats(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi lấy thống kê theo tháng:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingMonthStats(false);
    }
  };

  const fetchMonthlyRevenue = async (year) => {
    setLoadingMonthlyRevenue(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/revenue/monthly", {
        headers: tokenHeader(),
        params: { year },
      });
      setMonthlyRevenue(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi lấy doanh thu theo tháng:", err);
      if ([401, 403].includes(err?.response?.status)) handleLogout();
    } finally {
      setLoadingMonthlyRevenue(false);
    }
  };

  // ================== FETCH ON MOUNT ==================
  useEffect(() => {
    fetchUsers();
    fetchProducts();
    fetchProcessings();
    fetchPurchases();
    fetchOrders();
    fetchPromoCodes();
    fetchBlogs();
    fetchRevenueStats();
  }, []);

  // ================== FETCH WHEN MENU CHANGE ==================
  useEffect(() => {
    if (activeMenu === "dashboard") {
      fetchRevenueStats();
      fetchMonthStats(selectedYear, selectedMonth);
      fetchMonthlyRevenue(selectedYear);
    }
    if (activeMenu === "users") fetchUsers();
    if (activeMenu === "products") fetchProducts();
    if (activeMenu === "processing") fetchProcessings();
    if (activeMenu === "purchases") fetchPurchases();
    if (activeMenu === "orders") fetchOrders();
    if (activeMenu === "promo-codes") fetchPromoCodes();
    if (activeMenu === "reviews") fetchReviews();
    if (activeMenu === "blogs") fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMenu, selectedYear, selectedMonth]);

  // ================== USER ACTIONS ==================
  const handleUpdateUser = async (user) => {
    if (!user?._id) return;
    setUpdatingUserId(user._id);
    try {
      // Chỉ gửi phone nếu là người dùng local (không phải Google)
      const updateData = {
        name: user.name || "",
        email: user.email || "",
        role: user.role || "user",
      };
      
      // Chỉ thêm phone nếu là người dùng local
      if (user.provider === "local") {
        updateData.phone = user.phone || "";
      }
      
      const res = await axios.patch(
        `http://localhost:5000/api/admin/users/${user._id}`,
        updateData,
        { headers: tokenHeader() }
      );
      setUsers(users.map((u) => (u._id === user._id ? res.data : u)));
      alert("✅ Cập nhật user thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
        headers: tokenHeader(),
      });
      setUsers(users.filter((u) => u._id !== id));
      alert("🗑️ Xóa user thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  // ================== PRODUCT ACTIONS ==================
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setUpdatingProductId("new");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/products",
        { ...newProduct, price: Number(newProduct.price) || 0 },
        { headers: tokenHeader() }
      );
      setProducts([...products, res.data]);
      setNewProduct({
        productCode: "",
        name: "",
        brand: "",
        price: "",
        description: "",
        category: "",
        weight: "",
        image: "",
        inStock: true,
      });
      alert("✅ Thêm sản phẩm thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProductId(null);
    }
  };

  const startEditProduct = (p) => {
    setEditingProductId(p._id);
    setEditData({ ...p });
  };

  const handleUpdateProduct = async () => {
    if (!editingProductId) return;
    setUpdatingProductId(editingProductId);
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/admin/products/${editingProductId}`,
        { ...editData, price: Number(editData.price) || 0 },
        { headers: tokenHeader() }
      );
      setProducts(products.map((p) => (p._id === editingProductId ? res.data : p)));
      setEditingProductId(null);
      alert("✅ Cập nhật sản phẩm thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProductId(null);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
    setUpdatingProductId(id);
    try {
      await axios.delete(`http://localhost:5000/api/admin/products/${id}`, {
        headers: tokenHeader(),
      });
      setProducts(products.filter((p) => p._id !== id));
      alert("🗑️ Xóa sản phẩm thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProductId(null);
    }
  };

  // ================== PROCESSING ACTIONS ==================
  const handleAddProcessing = async (e) => {
    e.preventDefault();
    setUpdatingProcessingId("new");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/processings",
        newProcessing,
        { headers: tokenHeader() }
      );
      setProcessings([...processings, res.data]);
      setNewProcessing({ name: "", method: "", description: "", status: "pending" });
      alert("✅ Thêm gia công thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProcessingId(null);
    }
  };

  const startEditProcessing = (p) => {
    setEditingProcessingId(p._id);
    setProcessingEditData({ ...p });
  };

  const handleUpdateProcessing = async () => {
    if (!editingProcessingId) return;
    setUpdatingProcessingId(editingProcessingId);
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/admin/processings/${editingProcessingId}`,
        processingEditData,
        { headers: tokenHeader() }
      );
      setProcessings(processings.map((p) => (p._id === editingProcessingId ? res.data : p)));
      setEditingProcessingId(null);
      alert("✅ Cập nhật gia công thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProcessingId(null);
    }
  };

  const handleDeleteProcessing = async (id) => {
    if (!id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa gia công này?")) return;
    setUpdatingProcessingId(id);
    try {
      await axios.delete(`http://localhost:5000/api/admin/processings/${id}`, {
        headers: tokenHeader(),
      });
      setProcessings(processings.filter((p) => p._id !== id));
      alert("🗑️ Xóa gia công thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setUpdatingProcessingId(null);
    }
  };

  // ================== PROMO CODE ACTIONS ==================
  const handleAddPromoCode = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...newPromoCode,
        discountValue: Number(newPromoCode.discountValue),
        minOrderAmount: Number(newPromoCode.minOrderAmount) || 0,
        maxDiscountAmount: newPromoCode.maxDiscountAmount ? Number(newPromoCode.maxDiscountAmount) : null,
        usageLimit: newPromoCode.usageLimit ? Number(newPromoCode.usageLimit) : null,
      };
      const res = await axios.post(
        "http://localhost:5000/api/admin/promo-codes",
        payload,
        { headers: tokenHeader() }
      );
      setPromoCodes([...promoCodes, res.data]);
      setNewPromoCode({
        code: "",
        description: "",
        discountType: "percentage",
        discountValue: "",
        minOrderAmount: "",
        maxDiscountAmount: "",
        startDate: "",
        endDate: "",
        usageLimit: "",
        isActive: true,
      });
      alert("✅ Thêm mã khuyến mãi thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  const startEditPromoCode = (pc) => {
    setEditingPromoCodeId(pc._id);
    setPromoCodeEditData({
      code: pc.code,
      description: pc.description || "",
      discountType: pc.discountType,
      discountValue: pc.discountValue,
      minOrderAmount: pc.minOrderAmount || 0,
      maxDiscountAmount: pc.maxDiscountAmount || "",
      startDate: pc.startDate ? new Date(pc.startDate).toISOString().split('T')[0] : "",
      endDate: pc.endDate ? new Date(pc.endDate).toISOString().split('T')[0] : "",
      usageLimit: pc.usageLimit || "",
      isActive: pc.isActive,
    });
  };

  const handleUpdatePromoCode = async () => {
    if (!editingPromoCodeId) return;
    try {
      const payload = {
        ...promoCodeEditData,
        discountValue: Number(promoCodeEditData.discountValue),
        minOrderAmount: Number(promoCodeEditData.minOrderAmount) || 0,
        maxDiscountAmount: promoCodeEditData.maxDiscountAmount ? Number(promoCodeEditData.maxDiscountAmount) : null,
        usageLimit: promoCodeEditData.usageLimit ? Number(promoCodeEditData.usageLimit) : null,
      };
      const res = await axios.patch(
        `http://localhost:5000/api/admin/promo-codes/${editingPromoCodeId}`,
        payload,
        { headers: tokenHeader() }
      );
      setPromoCodes(promoCodes.map((pc) => (pc._id === editingPromoCodeId ? res.data : pc)));
      setEditingPromoCodeId(null);
      setPromoCodeEditData({});
      alert("✅ Cập nhật mã khuyến mãi thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  const handleDeletePromoCode = async (id) => {
    if (!id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa mã khuyến mãi này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/promo-codes/${id}`, {
        headers: tokenHeader(),
      });
      setPromoCodes(promoCodes.filter((pc) => pc._id !== id));
      alert("🗑️ Xóa mã khuyến mãi thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  // ================== BLOG ACTIONS ==================
  const handleAddBlog = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...newBlog,
        tags: newBlog.tags ? newBlog.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      };
      const res = await axios.post("http://localhost:5000/api/admin/blogs", payload, {
        headers: tokenHeader(),
      });
      setBlogs([...blogs, res.data]);
      setNewBlog({
        title: "",
        content: "",
        excerpt: "",
        author: "Admin",
        image: "",
        category: "tin-tuc",
        tags: "",
        isPublished: false,
        featured: false,
      });
      alert("✅ Thêm blog thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  const startEditBlog = (blog) => {
    setEditingBlogId(blog._id);
    setBlogEditData({
      title: blog.title || "",
      content: blog.content || "",
      excerpt: blog.excerpt || "",
      author: blog.author || "Admin",
      image: blog.image || "",
      category: blog.category || "tin-tuc",
      tags: Array.isArray(blog.tags) ? blog.tags.join(", ") : "",
      isPublished: blog.isPublished || false,
      featured: blog.featured || false,
    });
  };

  const handleUpdateBlog = async () => {
    if (!editingBlogId) return;
    try {
      const payload = {
        ...blogEditData,
        tags: blogEditData.tags ? blogEditData.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      };
      const res = await axios.patch(
        `http://localhost:5000/api/admin/blogs/${editingBlogId}`,
        payload,
        { headers: tokenHeader() }
      );
      setBlogs(blogs.map((b) => (b._id === editingBlogId ? res.data : b)));
      setEditingBlogId(null);
      setBlogEditData({});
      alert("✅ Cập nhật blog thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  const handleDeleteBlog = async (id) => {
    if (!id) return;
    if (!window.confirm("Bạn có chắc chắn muốn xóa blog này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/blogs/${id}`, {
        headers: tokenHeader(),
      });
      setBlogs(blogs.filter((b) => b._id !== id));
      alert("🗑️ Xóa blog thành công!");
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    }
  };

  // ======================= RENDER =======================
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2 className="admin-title"><img src="/deli/logo.svg" alt="DeliCoffee" /><span>Quản trị hệ thống</span></h2>
        <nav>
          <ul>
            <li className={activeMenu === "dashboard" ? "active" : ""} onClick={() => setActiveMenu("dashboard")}>📊 Dashboard</li>
            <li className={activeMenu === "users" ? "active" : ""} onClick={() => setActiveMenu("users")}>👤 Quản lý Người dùng</li>
            <li className={activeMenu === "products" ? "active" : ""} onClick={() => setActiveMenu("products")}>☕ Quản lý Sản phẩm</li>
            <li className={activeMenu === "processing" ? "active" : ""} onClick={() => setActiveMenu("processing")}>🏭 Quản lý Gia công Cà phê</li>
            <li className={activeMenu === "orders" ? "active" : ""} onClick={() => setActiveMenu("orders")}>📦 Quản lý Đơn hàng</li>
            <li className={activeMenu === "purchases" ? "active" : ""} onClick={() => setActiveMenu("purchases")}>🛒 Quản lý Thu mua Cà phê</li>
            <li className={activeMenu === "promo-codes" ? "active" : ""} onClick={() => setActiveMenu("promo-codes")}>🎁 Quản lý Mã khuyến mãi</li>
            <li className={activeMenu === "blogs" ? "active" : ""} onClick={() => setActiveMenu("blogs")}>📝 Quản lý Blog</li>
            <li className={activeMenu === "reviews" ? "active" : ""} onClick={() => setActiveMenu("reviews")}>⭐ Quản lý Đánh giá</li>
          </ul>
        </nav>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-brand"><strong>DeliCoffee Admin</strong><small>Quản lý hoạt động kinh doanh</small></div>
          <button className="logout" onClick={handleLogout}>Đăng xuất</button>
        </header>
        <div className="admin-content">
          {activeMenu === "dashboard" && (
            <div className="revenue-dashboard">
              <div className="section-header">
                <h1>📊 Tổng quan kinh doanh</h1>
                <button 
                  className="btn-refresh-stats" 
                  onClick={fetchRevenueStats}
                  disabled={loadingStats}
                >
                  {loadingStats ? "⏳ Đang tải..." : "🔄 Làm mới"}
                </button>
              </div>

              {loadingStats ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải thống kê...</p>
                </div>
              ) : revenueStats ? (
                <>
                  {/* Tổng quan */}
                  <div className="stats-overview">
                    <h2 className="stats-section-title">📈 Tổng quan</h2>
                    <div className="stats-grid">
                      <div className="stat-card total-orders">
                        <div className="stat-icon">📦</div>
                        <div className="stat-content">
                          <div className="stat-value">{revenueStats.totalOrders}</div>
                          <div className="stat-label">Tổng đơn hàng</div>
                        </div>
                      </div>
                      <div className="stat-card total-revenue">
                        <div className="stat-icon">💰</div>
                        <div className="stat-content">
                          <div className="stat-value">
                            {new Intl.NumberFormat('vi-VN').format(revenueStats.totalRevenue)} đ
                          </div>
                          <div className="stat-label">Tổng thu nhập</div>
                        </div>
                      </div>
                      <div className="stat-card delivered">
                        <div className="stat-icon">✅</div>
                        <div className="stat-content">
                          <div className="stat-value">{revenueStats.totalDelivered}</div>
                          <div className="stat-label">Đã giao thành công</div>
                        </div>
                      </div>
                      <div className="stat-card pending">
                        <div className="stat-icon">⏳</div>
                        <div className="stat-content">
                          <div className="stat-value">{revenueStats.totalPendingDelivery}</div>
                          <div className="stat-label">Đang đợi giao</div>
                        </div>
                      </div>
                      <div className="stat-card cancelled">
                        <div className="stat-icon">❌</div>
                        <div className="stat-content">
                          <div className="stat-value">{revenueStats.totalCancelled || 0}</div>
                          <div className="stat-label">Đơn hàng hủy</div>
                        </div>
                      </div>
                      <div className="stat-card refund">
                        <div className="stat-icon">💸</div>
                        <div className="stat-content">
                          <div className="stat-value">
                            {new Intl.NumberFormat('vi-VN').format(revenueStats.totalRefundAmount || 0)} đ
                          </div>
                          <div className="stat-label">Số tiền hoàn</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Thống kê theo thời gian */}
                  <div className="stats-time-periods">
                    <h2 className="stats-section-title">📅 Thống kê theo thời gian</h2>
                    <div className="time-periods-grid">
                      {/* Hôm nay */}
                      <div className="time-period-card today">
                        <div className="period-header">
                          <h3>📆 Hôm nay</h3>
                        </div>
                        <div className="period-stats">
                          <div className="period-stat-item">
                            <span className="period-stat-label">Số lượng đơn:</span>
                            <span className="period-stat-value">{revenueStats.today.orders}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Thu nhập:</span>
                            <span className="period-stat-value revenue">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.today.revenue)} đ
                            </span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã giao:</span>
                            <span className="period-stat-value success">{revenueStats.today.delivered}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đang đợi:</span>
                            <span className="period-stat-value warning">{revenueStats.today.pendingDelivery}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã hủy:</span>
                            <span className="period-stat-value cancelled">{revenueStats.today.cancelled || 0}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Tiền hoàn:</span>
                            <span className="period-stat-value refund">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.today.refundAmount || 0)} đ
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tuần này */}
                      <div className="time-period-card week">
                        <div className="period-header">
                          <h3>📅 Tuần này</h3>
                        </div>
                        <div className="period-stats">
                          <div className="period-stat-item">
                            <span className="period-stat-label">Số lượng đơn:</span>
                            <span className="period-stat-value">{revenueStats.week.orders}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Thu nhập:</span>
                            <span className="period-stat-value revenue">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.week.revenue)} đ
                            </span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã giao:</span>
                            <span className="period-stat-value success">{revenueStats.week.delivered}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đang đợi:</span>
                            <span className="period-stat-value warning">{revenueStats.week.pendingDelivery}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã hủy:</span>
                            <span className="period-stat-value cancelled">{revenueStats.week.cancelled || 0}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Tiền hoàn:</span>
                            <span className="period-stat-value refund">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.week.refundAmount || 0)} đ
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tháng này */}
                      <div className="time-period-card month">
                        <div className="period-header">
                          <h3>📅 Tháng này</h3>
                        </div>
                        <div className="period-stats">
                          <div className="period-stat-item">
                            <span className="period-stat-label">Số lượng đơn:</span>
                            <span className="period-stat-value">{revenueStats.month.orders}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Thu nhập:</span>
                            <span className="period-stat-value revenue">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.month.revenue)} đ
                            </span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã giao:</span>
                            <span className="period-stat-value success">{revenueStats.month.delivered}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đang đợi:</span>
                            <span className="period-stat-value warning">{revenueStats.month.pendingDelivery}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã hủy:</span>
                            <span className="period-stat-value cancelled">{revenueStats.month.cancelled || 0}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Tiền hoàn:</span>
                            <span className="period-stat-value refund">
                              {new Intl.NumberFormat('vi-VN').format(revenueStats.month.refundAmount || 0)} đ
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Thống kê theo tháng được chọn */}
                  <div className="stats-selected-month">
                    <div className="month-selector-section">
                      <h2 className="stats-section-title">📅 Thống kê theo tháng</h2>
                      <div className="month-year-selector">
                        <div className="selector-group">
                          <label>Năm:</label>
                          <select 
                            value={selectedYear} 
                            onChange={(e) => {
                              const year = parseInt(e.target.value);
                              setSelectedYear(year);
                              fetchMonthStats(year, selectedMonth);
                              fetchMonthlyRevenue(year);
                            }}
                            className="year-select"
                          >
                            {Array.from({ length: 5 }, (_, i) => {
                              const year = new Date().getFullYear() - 2 + i;
                              return (
                                <option key={year} value={year}>{year}</option>
                              );
                            })}
                          </select>
                        </div>
                        <div className="selector-group">
                          <label>Tháng:</label>
                          <select 
                            value={selectedMonth} 
                            onChange={(e) => {
                              const month = parseInt(e.target.value);
                              setSelectedMonth(month);
                              fetchMonthStats(selectedYear, month);
                            }}
                            className="month-select"
                          >
                            {[
                              "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
                              "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
                            ].map((monthName, index) => (
                              <option key={index} value={index}>{monthName}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {loadingMonthStats ? (
                      <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Đang tải thống kê...</p>
                      </div>
                    ) : monthStats ? (
                      <div className="time-period-card selected-month">
                        <div className="period-header">
                          <h3>📅 {[
                            "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
                            "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
                          ][selectedMonth]} {selectedYear}</h3>
                        </div>
                        <div className="period-stats">
                          <div className="period-stat-item">
                            <span className="period-stat-label">Số lượng đơn:</span>
                            <span className="period-stat-value">{monthStats.orders}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Thu nhập:</span>
                            <span className="period-stat-value revenue">
                              {new Intl.NumberFormat('vi-VN').format(monthStats.revenue)} đ
                            </span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã giao:</span>
                            <span className="period-stat-value success">{monthStats.delivered}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đang đợi:</span>
                            <span className="period-stat-value warning">{monthStats.pendingDelivery}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Đã hủy:</span>
                            <span className="period-stat-value cancelled">{monthStats.cancelled || 0}</span>
                          </div>
                          <div className="period-stat-item">
                            <span className="period-stat-label">Tiền hoàn:</span>
                            <span className="period-stat-value refund">
                              {new Intl.NumberFormat('vi-VN').format(monthStats.refundAmount || 0)} đ
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Biểu đồ doanh thu theo tháng */}
                  <div className="monthly-revenue-chart">
                    <h2 className="stats-section-title">📊 Biểu đồ doanh thu theo tháng - Năm {selectedYear}</h2>
                    {loadingMonthlyRevenue ? (
                      <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Đang tải biểu đồ...</p>
                      </div>
                    ) : monthlyRevenue && monthlyRevenue.data ? (
                      <div className="chart-container">
                        <ResponsiveContainer width="100%" height={400}>
                          <BarChart data={monthlyRevenue.data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                              dataKey="monthName" 
                              tick={{ fontSize: 12 }}
                              angle={-45}
                              textAnchor="end"
                              height={80}
                            />
                            <YAxis 
                              tick={{ fontSize: 12 }}
                              tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                            />
                            <Tooltip 
                              formatter={(value) => `${new Intl.NumberFormat('vi-VN').format(value)} đ`}
                              labelStyle={{ color: '#333' }}
                            />
                            <Legend />
                            <Bar 
                              dataKey="revenue" 
                              fill="#a77a53" 
                              name="Doanh thu (₫)"
                              radius={[8, 8, 0, 0]}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="empty-state">
                        <div className="empty-icon">📊</div>
                        <p>Không có dữ liệu biểu đồ</p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📊</div>
                  <p>Không có dữ liệu thống kê</p>
                </div>
              )}
            </div>
          )}

          {/* ================= USERS ================= */}
          {activeMenu === "users" && (
            <div className="user-management">
              <div className="section-header">
                <h1>👤 Quản lý Người dùng</h1>
                <div className="stats-badge">
                  <span className="stats-number">{users.length}</span>
                  <span className="stats-label">Người dùng</span>
                </div>
              </div>
              {loadingUsers ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải dữ liệu...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">👥</div>
                  <p>⚠️ Chưa có người dùng nào</p>
                </div>
              ) : (
                <div className="users-grid">
                  {users.map(u => (
                    <div key={u._id} className="user-card-admin">
                      <div className="user-card-header">
                        <div className="user-avatar">
                          {u.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div className="user-basic-info">
                          <h3>{u.name || "Chưa có tên"}</h3>
                          <p className="user-email">{u.email || "Chưa có email"}</p>
                        </div>
                      </div>
                      
                      <div className="user-details-section">
                        {u.provider === "google" ? (
                          <div className="detail-row">
                            <span className="detail-label">🔐 Phương thức đăng nhập:</span>
                            <div className="provider-badge">
                              <span className="google-badge">🔵 Đăng nhập bằng Google</span>
                            </div>
                          </div>
                        ) : (
                          <div className="detail-row">
                            <span className="detail-label">📱 Số điện thoại:</span>
                            <input 
                              className="detail-input" 
                              type="tel"
                              value={u.phone || ""} 
                              onChange={e => setUsers(users.map(user => user._id === u._id ? { ...user, phone: e.target.value } : user))} 
                              placeholder="Nhập số điện thoại"
                            />
                          </div>
                        )}
                        <div className="detail-row">
                          <span className="detail-label">🎭 Vai trò:</span>
                          <select 
                            className="detail-select"
                            value={u.role || "user"} 
                            onChange={e => setUsers(users.map(user => user._id === u._id ? { ...user, role: e.target.value } : user))}
                          >
                            <option value="user">👤 User</option>
                            <option value="admin">👑 Admin</option>
                          </select>
                        </div>
                      </div>

                      <div className="user-actions">
                        <button 
                          className="btn-save-card"
                          onClick={() => handleUpdateUser(u)} 
                          disabled={updatingUserId === u._id}
                        >
                          {updatingUserId === u._id ? "⏳ Đang lưu..." : "💾 Lưu thay đổi"}
                          </button>
                        <button 
                          className="btn-delete-card"
                          onClick={() => handleDeleteUser(u._id)} 
                          disabled={updatingUserId === u._id}
                        >
                          🗑️ Xóa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= PRODUCTS ================= */}
          {activeMenu === "products" && (
            <div className="product-management">
              {/* Form thêm sản phẩm */}
              <div className="form-card">
              <form className="product-form" onSubmit={handleAddProduct}>
                  <div className="form-header">
                    <h2>➕ Thêm sản phẩm mới</h2>
                    <p className="form-subtitle">Điền thông tin sản phẩm để thêm vào hệ thống</p>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>🏷️ Mã sản phẩm *</label>
                      <input required placeholder="VD: CF001" value={newProduct.productCode} onChange={e => setNewProduct({ ...newProduct, productCode: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>☕ Tên sản phẩm *</label>
                <input required placeholder="Tên sản phẩm" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>🏢 Thương hiệu *</label>
                <input required placeholder="Thương hiệu" value={newProduct.brand} onChange={e => setNewProduct({ ...newProduct, brand: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>💰 Giá (₫) *</label>
                      <input required type="number" placeholder="0" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>⚖️ Trọng lượng</label>
                      <input placeholder="VD: 500g, 1kg" value={newProduct.weight} onChange={e => setNewProduct({ ...newProduct, weight: e.target.value })} />
                    </div>
                    <div className="form-group full-width">
                      <label>📂 Danh mục *</label>
                <select required value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                  <option value="">-- Chọn danh mục --</option>
                        <option value="ca-phe-nguyen-chat">☕ Cà phê nguyên chất</option>
                        <option value="ca-phe-tien-loi">📦 Cà phê tiện lợi</option>
                        <option value="ca-phe-truyen-thong">🏛️ Cà phê truyền thống</option>
                </select>
                    </div>
                    <div className="form-group full-width">
                      <label>📝 Mô tả</label>
                      <textarea rows="3" placeholder="Mô tả chi tiết về sản phẩm..." value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} />
                    </div>
                    <div className="form-group full-width">
                      <label>🖼️ Link hình ảnh</label>
                      <input placeholder="https://example.com/image.jpg" value={newProduct.image} onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} />
                    </div>
                    <div className="form-group full-width">
                      <label>📦 Trạng thái tồn kho</label>
                      <select value={newProduct.inStock ? "true" : "false"} onChange={e => setNewProduct({ ...newProduct, inStock: e.target.value === "true" })}>
                        <option value="true">✅ Còn hàng</option>
                        <option value="false">❌ Hết hàng</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn-submit-form" disabled={updatingProductId === "new"}>
                    {updatingProductId === "new" ? "⏳ Đang thêm..." : "✅ Thêm sản phẩm"}
                  </button>
              </form>
              </div>

              {/* Danh sách sản phẩm */}
              <div className="section-header">
              <h1>☕ Danh sách sản phẩm</h1>
                <div className="stats-badge">
                  <span className="stats-number">{products.length}</span>
                  <span className="stats-label">Sản phẩm</span>
                </div>
              </div>
              {products.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">☕</div>
                  <p>⚠️ Chưa có sản phẩm nào</p>
                </div>
              ) : (
                <div className="products-grid">
                  {products.map((p) => (
                    <div key={p._id} className="product-card-admin">
                      <div className="product-card-image">
                        {p.image ? (
                          <img src={productImage(p.image, p.name)} onError={(e) => productImageError(e, p.name)} alt={p.name} />
                        ) : (
                          <div className="product-placeholder">☕</div>
                        )}
                      </div>
                      
                      {editingProductId === p._id ? (
                        <div className="product-edit-form">
                          <div className="edit-form-grid">
                            <div className="edit-form-group">
                              <label>🏷️ Mã sản phẩm</label>
                              <input value={editData.productCode || ""} onChange={e => setEditData({ ...editData, productCode: e.target.value })} />
                            </div>
                            <div className="edit-form-group">
                              <label>☕ Tên sản phẩm</label>
                              <input value={editData.name || ""} onChange={e => setEditData({ ...editData, name: e.target.value })} />
                            </div>
                            <div className="edit-form-group">
                              <label>🏢 Thương hiệu</label>
                              <input value={editData.brand || ""} onChange={e => setEditData({ ...editData, brand: e.target.value })} />
                            </div>
                            <div className="edit-form-group">
                              <label>💰 Giá (₫)</label>
                              <input type="number" value={editData.price || ""} onChange={e => setEditData({ ...editData, price: e.target.value })} />
                            </div>
                            <div className="edit-form-group">
                              <label>⚖️ Trọng lượng</label>
                              <input value={editData.weight || ""} onChange={e => setEditData({ ...editData, weight: e.target.value })} />
                            </div>
                            <div className="edit-form-group full-width">
                              <label>📂 Danh mục</label>
                        <select value={editData.category || ""} onChange={e => setEditData({ ...editData, category: e.target.value })}>
                                <option value="ca-phe-nguyen-chat">☕ Cà phê nguyên chất</option>
                                <option value="ca-phe-tien-loi">📦 Cà phê tiện lợi</option>
                                <option value="ca-phe-truyen-thong">🏛️ Cà phê truyền thống</option>
                        </select>
                            </div>
                            <div className="edit-form-group full-width">
                              <label>📝 Mô tả</label>
                              <textarea rows="3" value={editData.description || ""} onChange={e => setEditData({ ...editData, description: e.target.value })} />
                            </div>
                            <div className="edit-form-group full-width">
                              <label>🖼️ Link hình ảnh</label>
                              <input value={editData.image || ""} onChange={e => setEditData({ ...editData, image: e.target.value })} />
                            </div>
                            <div className="edit-form-group full-width">
                              <label>📦 Trạng thái tồn kho</label>
                              <select value={editData.inStock !== undefined ? (editData.inStock ? "true" : "false") : "true"} onChange={e => setEditData({ ...editData, inStock: e.target.value === "true" })}>
                                <option value="true">✅ Còn hàng</option>
                                <option value="false">❌ Hết hàng</option>
                              </select>
                            </div>
                          </div>
                          <div className="edit-form-actions">
                            <button className="btn-save-card" onClick={handleUpdateProduct} disabled={updatingProductId === editingProductId}>
                              {updatingProductId === editingProductId ? "⏳ Đang lưu..." : "💾 Lưu"}
                            </button>
                            <button className="btn-cancel-card" onClick={() => setEditingProductId(null)}>✕ Hủy</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="product-card-content">
                            <div className="product-header">
                              <span className="product-code">{p.productCode || "N/A"}</span>
                              <span className="category-badge">
                                {p.category === "ca-phe-nguyen-chat" && "☕ Nguyên chất"}
                                {p.category === "ca-phe-tien-loi" && "📦 Tiện lợi"}
                                {p.category === "ca-phe-truyen-thong" && "🏛️ Truyền thống"}
                                {!["ca-phe-nguyen-chat", "ca-phe-tien-loi", "ca-phe-truyen-thong"].includes(p.category) && p.category}
                              </span>
                            </div>
                            <h3 className="product-name">{p.name || "Chưa có tên"}</h3>
                            {p.brand && <p className="product-brand">🏢 {p.brand}</p>}
                            <div className="product-stock-status">
                              <span className={`stock-badge ${p.inStock !== false ? 'in-stock' : 'out-of-stock'}`}>
                                {p.inStock !== false ? '✅ Còn hàng' : '❌ Hết hàng'}
                              </span>
                            </div>
                            <div className="product-info-row">
                              <div className="product-price-section">
                                <span className="price-label">Giá:</span>
                                <span className="price-cell">
                                  {p.price ? `${p.price.toLocaleString('vi-VN')}₫` : "Liên hệ"}
                                </span>
                              </div>
                              {p.weight && (
                                <div className="product-weight-section">
                                  <span className="weight-label">Trọng lượng:</span>
                                  <span className="product-weight">{p.weight}</span>
                                </div>
                              )}
                            </div>
                            {p.description && (
                              <div className="product-description-wrapper">
                                <p className="product-description" title={p.description}>
                                  {p.description.length > 100 ? `${p.description.substring(0, 100)}...` : p.description}
                                </p>
                              </div>
                            )}
                          </div>
                          <div className="product-actions">
                            <button className="btn-edit-card" onClick={() => startEditProduct(p)}>✏️ Sửa</button>
                            <button className="btn-delete-card" onClick={() => handleDeleteProduct(p._id)} disabled={updatingProductId === p._id}>
                              {updatingProductId === p._id ? "⏳..." : "🗑️ Xóa"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= PROCESSINGS ================= */}
          {activeMenu === "processing" && (
            <div className="processing-management">
              <div className="form-card">
              <form className="processing-form" onSubmit={handleAddProcessing}>
                  <div className="form-header">
                    <h2>➕ Thêm gia công cà phê</h2>
                    <p className="form-subtitle">Thêm phương thức gia công mới vào hệ thống</p>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>🏭 Tên gia công *</label>
                      <input placeholder="VD: Rang xay, Pha chế..." value={newProcessing.name} onChange={e => setNewProcessing({ ...newProcessing, name: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>💰 Giá (VND/kg) *</label>
                      <input type="number" placeholder="0" value={newProcessing.method} onChange={e => setNewProcessing({ ...newProcessing, method: e.target.value })} required />
                    </div>
                    <div className="form-group full-width">
                      <label>📝 Ghi chú</label>
                      <textarea rows="3" placeholder="Mô tả chi tiết về phương thức gia công..." value={newProcessing.description} onChange={e => setNewProcessing({ ...newProcessing, description: e.target.value })} />
                    </div>
                  </div>
                  <button type="submit" className="btn-submit-form" disabled={updatingProcessingId === "new"}>
                    {updatingProcessingId === "new" ? "⏳ Đang thêm..." : "✅ Thêm gia công"}
                  </button>
              </form>
              </div>

              <div className="section-header">
              <h1>🏭 Danh sách gia công</h1>
                <div className="stats-badge">
                  <span className="stats-number">{processings.length}</span>
                  <span className="stats-label">Phương thức</span>
                </div>
              </div>
              {processings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🏭</div>
                  <p>⚠️ Chưa có phương thức gia công nào</p>
                </div>
              ) : (
                <div className="processings-grid">
                    {processings.map((p) => {
                      const isEditing = editingProcessingId === p._id;
                      return (
                      <div key={p._id} className="processing-card-admin">
                          {isEditing ? (
                          <div className="processing-edit-form">
                            <div className="edit-form-group">
                              <label>🏭 Tên gia công</label>
                              <input value={processingEditData.name || ""} onChange={e => setProcessingEditData({ ...processingEditData, name: e.target.value })} />
                            </div>
                            <div className="edit-form-group">
                              <label>💰 Giá (VND/kg)</label>
                              <input type="number" value={processingEditData.method || ""} onChange={e => setProcessingEditData({ ...processingEditData, method: e.target.value })} />
                            </div>
                            <div className="edit-form-group full-width">
                              <label>📝 Ghi chú</label>
                              <textarea rows="3" value={processingEditData.description || ""} onChange={e => setProcessingEditData({ ...processingEditData, description: e.target.value })} />
                            </div>
                            <div className="edit-form-actions">
                              <button className="btn-save-card" onClick={handleUpdateProcessing} disabled={updatingProcessingId === editingProcessingId}>
                                {updatingProcessingId === editingProcessingId ? "⏳ Đang lưu..." : "💾 Lưu"}
                              </button>
                              <button className="btn-cancel-card" onClick={() => setEditingProcessingId(null)}>✕ Hủy</button>
                            </div>
                          </div>
                          ) : (
                            <>
                            <div className="processing-card-content">
                              <div className="processing-icon">🏭</div>
                              <h3 className="processing-name">{p.name}</h3>
                              <div className="processing-price">
                                <span className="price-label">Giá:</span>
                                <span className="price-value">{p.method?.toLocaleString('vi-VN')}₫/kg</span>
                              </div>
                              {p.description && (
                                <p className="processing-description">{p.description}</p>
                              )}
                            </div>
                            <div className="processing-actions">
                              <button className="btn-edit-card" onClick={() => startEditProcessing(p)}>✏️ Sửa</button>
                              <button className="btn-delete-card" onClick={() => handleDeleteProcessing(p._id)} disabled={updatingProcessingId === p._id}>
                                🗑️ Xóa
                              </button>
                            </div>
                            </>
                          )}
                      </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}
           {activeMenu === "purchases" && (
  <div className="purchase-management">
    {/* --- Thêm thu mua --- */}
    <div className="form-card">
    <form onSubmit={handleAddPurchase}>
        <div className="form-header">
          <h2>➕ Thêm thu mua cà phê</h2>
          <p className="form-subtitle">Thêm thông tin thu mua cà phê mới</p>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>🌱 Tên sản phẩm *</label>
      <input
        placeholder="Tên sản phẩm"
        value={newPurchase.name}
        onChange={e => setNewPurchase({ ...newPurchase, name: e.target.value })}
        required
      />
          </div>

          <div className="form-group">
            <label>⚖️ Trọng lượng (kg) *</label>
     <input
              type="text"
              placeholder="VD: 1-5 hoặc 40-100"
  value={newPurchase.weight}
  onChange={e => setNewPurchase({ ...newPurchase, weight: e.target.value })}
  required
/>
          </div>

          <div className="form-group">
            <label>⭐ Chất lượng *</label>
      <select
        value={newPurchase.quality}
        onChange={e => setNewPurchase({ ...newPurchase, quality: e.target.value })}
        required
      >
        <option value="">-- Chọn chất lượng --</option>
              <option value="loại 1">⭐ Loại 1</option>
              <option value="loại 2">⭐⭐ Loại 2</option>
              <option value="đặc biệt">⭐⭐⭐ Đặc biệt</option>
      </select>
          </div>

          <div className="form-group">
            <label>💰 Giá (₫) *</label>
      <input
        type="number"
              placeholder="0"
        value={newPurchase.price}
        onChange={e => setNewPurchase({ ...newPurchase, price: e.target.value })}
        step="100"
        min="0"
        required
      />
          </div>

          <div className="form-group">
            <label>🌿 Loại cà phê</label>
      <select
        value={newPurchase.type}
        onChange={e => setNewPurchase({ ...newPurchase, type: e.target.value })}
      >
              <option value="tươi">🌿 Cà phê Tươi</option>
              <option value="khô">☕ Cà phê Khô</option>
      </select>
          </div>
        </div>
        <button type="submit" className="btn-submit-form">✅ Thêm thu mua</button>
    </form>
    </div>

    {/* --- Danh sách thu mua --- */}
    <div className="section-header">
    <h1>🛒 Danh sách thu mua</h1>
      <div className="stats-badge">
        <span className="stats-number">{purchases.length}</span>
        <span className="stats-label">Mục thu mua</span>
      </div>
    </div>
    {purchases.length === 0 ? (
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <p>⚠️ Chưa có mục thu mua nào</p>
      </div>
    ) : (
      <div className="purchases-grid">
        {purchases.map((p) => {
    const isEditing = editingPurchaseId === p._id;
    return (
            <div key={p._id} className="purchase-card-admin">
        {isEditing ? (
                <div className="purchase-edit-form">
                  <div className="edit-form-group">
                    <label>🌱 Tên sản phẩm</label>
                    <input value={purchaseEditData.name || ""} onChange={e => setPurchaseEditData({ ...purchaseEditData, name: e.target.value })} />
                  </div>
                  <div className="edit-form-group">
                    <label>⚖️ Trọng lượng (kg)</label>
                    <input type="text" value={purchaseEditData.weight || ""} onChange={e => setPurchaseEditData({ ...purchaseEditData, weight: e.target.value })} placeholder="VD: 1-5 hoặc 40-100" />
                  </div>
                  <div className="edit-form-group">
                    <label>⭐ Chất lượng</label>
                    <select value={purchaseEditData.quality || ""} onChange={e => setPurchaseEditData({ ...purchaseEditData, quality: e.target.value })}>
                      <option value="loại 1">⭐ Loại 1</option>
                      <option value="loại 2">⭐⭐ Loại 2</option>
                      <option value="đặc biệt">⭐⭐⭐ Đặc biệt</option>
              </select>
                  </div>
                  <div className="edit-form-group">
                    <label>💰 Giá (₫)</label>
                    <input type="number" value={purchaseEditData.price || ""} onChange={e => setPurchaseEditData({ ...purchaseEditData, price: e.target.value })} step="100" min="0" />
                  </div>
                  <div className="edit-form-group">
                    <label>🌿 Loại cà phê</label>
                    <select value={purchaseEditData.type || "tươi"} onChange={e => setPurchaseEditData({ ...purchaseEditData, type: e.target.value })}>
                      <option value="tươi">🌿 Cà phê Tươi</option>
                      <option value="khô">☕ Cà phê Khô</option>
              </select>
                  </div>
                  <div className="edit-form-actions">
              <button
                      className="btn-save-card"
                onClick={async () => {
                  try {
                    const payload = {
                      ...purchaseEditData,
                      price: parseFloat(purchaseEditData.price),
                    };
                    const res = await axios.patch(
                      `http://localhost:5000/api/admin/purchases/${editingPurchaseId}`,
                      payload,
                      { headers: tokenHeader() }
                    );
                    setPurchases(purchases.map(p => p._id === editingPurchaseId ? res.data : p));
                    setEditingPurchaseId(null);
                    setPurchaseEditData({});
                    alert("✅ Cập nhật thành công!");
                  } catch (err) {
                    alert(err?.response?.data?.message || err.message);
                  }
                }}
              >
                      💾 Lưu
              </button>
                    <button className="btn-cancel-card" onClick={() => { setEditingPurchaseId(null); setPurchaseEditData({}); }}>
                      ✕ Hủy
              </button>
                  </div>
                </div>
        ) : (
          <>
                  <div className="purchase-card-content">
                    <div className="purchase-header">
                      <h3 className="purchase-name">{p.name}</h3>
                      <span className="type-badge">{p.type === "tươi" ? "🌿 Tươi" : "☕ Khô"}</span>
                    </div>
                    <div className="purchase-details">
                      <div className="purchase-detail-item">
                        <span className="detail-label">⚖️ Trọng lượng:</span>
                        <span className="detail-value">{p.weight}</span>
                      </div>
                      <div className="purchase-detail-item">
                        <span className="detail-label">⭐ Chất lượng:</span>
                        <span className="quality-badge">{p.quality}</span>
                      </div>
                      <div className="purchase-detail-item">
                        <span className="detail-label">💰 Giá:</span>
                        <span className="price-cell">{p.price.toLocaleString('vi-VN')}₫</span>
                      </div>
                    </div>
                  </div>
                  <div className="purchase-actions">
                    <button className="btn-edit-card" onClick={() => { setEditingPurchaseId(p._id); setPurchaseEditData(p); }}>✏️ Sửa</button>
                    <button className="btn-delete-card" onClick={() => handleDeletePurchase(p._id)}>🗑️ Xóa</button>
                  </div>
          </>
        )}
            </div>
          );
        })}
      </div>
    )}
  </div>
)}


          {/* ================= ORDERS ================= */}
          {activeMenu === "orders" && (
            <div className="order-management">
              <div className="section-header-with-refresh">
                <h1>📦 Quản lý Đơn hàng</h1>
                <button
                  onClick={fetchOrders}
                  disabled={loadingOrders}
                  className="btn-refresh-orders"
                  title="Làm mới danh sách đơn hàng"
                >
                  {loadingOrders ? "⏳ Đang tải..." : "🔄 Làm mới"}
                </button>
              </div>
              {loadingOrders ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải đơn hàng...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="empty-state">
                  <p>⚠️ Chưa có đơn hàng nào</p>
                </div>
              ) : (
                <div className="orders-grid">
                  {orders.map((order) => {
                    const isEditing = editingOrderId === order._id;
                    const totalItems = order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;
                    
                    return (
                      <div key={order._id} className="order-card-admin">
                        <div className="order-card-header-admin">
                          <div className="order-id-admin">
                            <span className="order-id-label-admin">Mã đơn:</span>
                            <span className="order-id-value-admin">#{order._id?.slice(-8).toUpperCase()}</span>
                          </div>
                          <div className="order-date-admin">
                            🕒 {new Date(order.createdAt).toLocaleString('vi-VN')}
                          </div>
                        </div>

                        {/* Thông tin khách hàng */}
                        {order.info && (
                          <div className="order-customer-admin">
                            <h3>👤 Thông tin khách hàng</h3>
                            <div className="customer-info-grid">
                              <div><strong>Họ tên:</strong> {order.info.fullName || "N/A"}</div>
                              <div><strong>SĐT:</strong> {order.info.phone || "N/A"}</div>
                              <div className="full-width"><strong>Địa chỉ:</strong> {order.info.address || "N/A"}</div>
                              {order.info.note && (
                                <div className="full-width"><strong>Ghi chú:</strong> {order.info.note}</div>
                              )}
                            </div>
  </div>
)}

                        {/* Sản phẩm */}
                        <div className="order-products-admin">
                          <h3>🛍️ Sản phẩm ({totalItems} sản phẩm)</h3>
                          <div className="order-items-list-admin">
                            {order.items?.map((item, idx) => (
                              <div key={idx} className="order-item-admin">
                                <img src={productImage(item.image, item.name)} onError={(e) => productImageError(e, item.name)} alt={item.name} className="order-item-img-admin" />
                                <div className="order-item-info-admin">
                                  <div className="item-name-admin">{item.name}</div>
                                  <div className="item-meta-admin">
                                    <span>SL: {item.quantity}</span>
                                    <span>Giá: {(item.price || 0).toLocaleString('vi-VN')}₫</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tổng tiền */}
                        <div className="order-summary-admin">
                          <div className="summary-row-admin">
                            <span>Tạm tính:</span>
                            <span>{(order.subtotal || (order.totalPrice - (order.shippingFee || 0) + (order.discountAmount || 0))).toLocaleString('vi-VN')}₫</span>
                          </div>
                          {(order.shippingFee || 0) > 0 && (
                            <div className="summary-row-admin shipping">
                              <span>Phí vận chuyển:</span>
                              <span>{order.shippingFee.toLocaleString('vi-VN')}₫</span>
                            </div>
                          )}
                          {(order.shippingFee || 0) === 0 && (
                            <div className="summary-row-admin shipping free">
                              <span>Phí vận chuyển:</span>
                              <span>Miễn phí</span>
                            </div>
                          )}
                          {order.promoCode && order.discountAmount > 0 && (
                            <div className="summary-row-admin discount">
                              <span>Giảm ({order.promoCode}):</span>
                              <span>-{order.discountAmount.toLocaleString('vi-VN')}₫</span>
                            </div>
                          )}
                          <div className="summary-row-admin total">
                            <span><strong>Tổng cộng:</strong></span>
                            <span><strong>{order.totalPrice.toLocaleString('vi-VN')}₫</strong></span>
                          </div>
                          <div className="summary-row-admin">
                            <span>Phương thức:</span>
                            <span className={`payment-method-badge ${order.method}`}>
                              {order.method === "cod" 
                                ? "💵 COD" 
                                : order.method === "paypal"
                                ? "💳 PayPal"
                                : order.method === "momo"
                                ? "📱 MoMo"
                                : "💳 Online"}
                            </span>
                          </div>
                        </div>

                        {/* Trạng thái */}
                        <div className="order-status-admin">
                          {isEditing ? (
                            <div className="status-edit-form">
                              <div className="form-group">
                                <label>Trạng thái đơn hàng:</label>
                                <select
                                  value={orderEditData.status || order.status}
                                  onChange={(e) => setOrderEditData({ ...orderEditData, status: e.target.value })}
                                >
                                  <option value="Đang xử lý">Đang xử lý</option>
                                  <option value="Xác nhận đơn hàng">Xác nhận đơn hàng</option>
                                  <option value="Chuẩn bị đơn hàng">Chuẩn bị đơn hàng</option>
                                  <option value="Đang giao hàng">Đang giao hàng</option>
                                  <option value="Giao thành công">Giao thành công</option>
                                  <option value="Đã hủy">Đã hủy</option>
                                </select>
                              </div>
                              <div className="form-group">
                                <label>Trạng thái thanh toán:</label>
                                <select
                                  value={orderEditData.paymentStatus || order.paymentStatus}
                                  onChange={(e) => setOrderEditData({ ...orderEditData, paymentStatus: e.target.value })}
                                >
                                  <option value="paid">✅ Đã thanh toán</option>
                                  <option value="unpaid">⏳ Chưa thanh toán</option>
                                  <option value="failed">❌ Thanh toán thất bại</option>
                                  <option value="cancelled">🚫 Đã hủy</option>
                                </select>
                              </div>
                              {order.paypalOrderId && (
                                <div className="form-group">
                                  <label>PayPal Order ID:</label>
                                  <input 
                                    type="text" 
                                    value={order.paypalOrderId} 
                                    disabled 
                                    style={{ fontSize: '0.85rem', color: '#666', padding: '4px 8px' }}
                                  />
                                </div>
                              )}
                              {order.paypalTransactionId && (
                                <div className="form-group">
                                  <label>PayPal Transaction ID:</label>
                                  <input 
                                    type="text" 
                                    value={order.paypalTransactionId} 
                                    disabled 
                                    style={{ fontSize: '0.85rem', color: '#666', padding: '4px 8px' }}
                                  />
                                </div>
                              )}
                              <div className="form-actions">
                                <button
                                  onClick={async () => {
                                    try {
                                      const res = await axios.put(
                                        `http://localhost:5000/api/admin/orders/${editingOrderId}/status`,
                                        {
                                          status: orderEditData.status || order.status,
                                          paymentStatus: orderEditData.paymentStatus || order.paymentStatus,
                                        },
                                        { headers: tokenHeader() }
                                      );
                                      setOrders(orders.map((o) => (o._id === editingOrderId ? res.data.order : o)));
                                      setEditingOrderId(null);
                                      setOrderEditData({});
                                      alert("✅ Cập nhật trạng thái thành công!");
                                    } catch (err) {
                                      alert(err?.response?.data?.message || err.message);
                                    }
                                  }}
                                  className="btn-save"
                                >
                                  💾 Lưu
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingOrderId(null);
                                    setOrderEditData({});
                                  }}
                                  className="btn-cancel"
                                >
                                  ✕ Hủy
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="status-display">
                              <div className="status-badges-admin">
                                <span className={`status-badge-admin order ${(order.status || "").toLowerCase().replace(/\s/g, "-")}`}>
                                  {order.status === "Đang xử lý" && "⏳"}
                                  {order.status === "Xác nhận đơn hàng" && "✅"}
                                  {order.status === "Chuẩn bị đơn hàng" && "📦"}
                                  {order.status === "Đang giao hàng" && "🚚"}
                                  {order.status === "Giao thành công" && "🎉"}
                                  {order.status === "Đã hủy" && "❌"}
                                  {order.status || "Chưa xác định"}
                                </span>
                                <span className={`status-badge-admin payment ${order.paymentStatus || "unknown"}`}>
                                  {order.paymentStatus === "paid" && "✅"}
                                  {order.paymentStatus === "unpaid" && "⏳"}
                                  {order.paymentStatus === "failed" && "❌"}
                                  {order.paymentStatus === "cancelled" && "🚫"}
                                  {order.paymentStatus === "paid" 
                                    ? `Đã thanh toán${order.method === "paypal" && order.paypalTransactionId ? " (PayPal)" : order.method === "momo" ? " (MoMo)" : ""}` 
                                    : order.paymentStatus === "unpaid" 
                                    ? "Chưa thanh toán" 
                                    : order.paymentStatus === "failed" 
                                    ? "Thất bại" 
                                    : order.paymentStatus === "cancelled"
                                    ? "Đã hủy"
                                    : "Chưa xác định"}
                                </span>
                              </div>
                              <div className="order-actions-buttons">
                                <button
                                  onClick={() => {
                                    setEditingOrderId(order._id);
                                    setOrderEditData({
                                      status: order.status,
                                      paymentStatus: order.paymentStatus,
                                    });
                                  }}
                                  className="btn-edit-status"
                                >
                                  ✏️ Cập nhật trạng thái
                                </button>
                                <button
                                  onClick={() => {
                                    setEditingOrderInfoId(order._id);
                                    setOrderInfoEditData({
                                      info: { ...order.info },
                                      items: [...(order.items || [])],
                                      totalPrice: order.totalPrice,
                                    });
                                  }}
                                  className="btn-edit-card"
                                >
                                  ✏️ Sửa đơn hàng
                                </button>
                                <button
                                  onClick={async () => {
                                    const confirmMessage = `⚠️ CẢNH BÁO: XÓA ĐƠN HÀNG\n\n` +
                                      `Mã đơn: #${order._id?.slice(-8).toUpperCase()}\n` +
                                      `Khách hàng: ${order.info?.fullName || "N/A"}\n` +
                                      `Tổng tiền: ${order.totalPrice?.toLocaleString('vi-VN')}₫\n\n` +
                                      `⚠️ Khi xóa đơn hàng:\n` +
                                      `- Đơn hàng sẽ bị xóa vĩnh viễn khỏi hệ thống\n` +
                                      `- Khách hàng sẽ không thể xem đơn hàng này nữa\n` +
                                      `- Hành động này KHÔNG THỂ hoàn tác!\n\n` +
                                      `Bạn có chắc chắn muốn xóa đơn hàng này?`;
                                    
                                    if (!window.confirm(confirmMessage)) return;
                                    
                                    setDeletingOrderId(order._id);
                                    try {
                                      console.log(`🗑️ [AdminDashboard] Deleting order: ${order._id}`);
                                      const res = await axios.delete(
                                        `http://localhost:5000/api/admin/orders/${order._id}`,
                                        { headers: tokenHeader() }
                                      );
                                      console.log(`✅ [AdminDashboard] Delete response:`, res.data);
                                      setOrders(orders.filter((o) => o._id !== order._id));
                                      alert("✅ Xóa đơn hàng thành công!\n\nLưu ý: Khách hàng sẽ không thể xem đơn hàng này nữa.");
                                    } catch (err) {
                                      console.error(`❌ [AdminDashboard] Delete error:`, err);
                                      const errorMsg = err?.response?.data?.message || err.message || "Lỗi không xác định";
                                      alert(`❌ Lỗi khi xóa đơn hàng: ${errorMsg}\n\nVui lòng kiểm tra lại hoặc thử lại sau.`);
                                    } finally {
                                      setDeletingOrderId(null);
                                    }
                                  }}
                                  className="btn-delete-card"
                                  disabled={deletingOrderId === order._id}
                                >
                                  {deletingOrderId === order._id ? "⏳ Đang xóa..." : "🗑️ Xóa đơn hàng"}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Thông tin hoàn tiền - hiển thị khi đơn hàng đã hủy và đã thanh toán online */}
                        {order.status === "Đã hủy" && 
                         (order.paymentStatus === "paid") && 
                         (order.method === "paypal" || order.method === "momo") && (
                          <div className="refund-info-section-admin">
                            <div className="refund-info-header-admin">
                              <span className="refund-icon-admin">💰</span>
                              <h3 className="refund-title-admin">Thông tin hoàn tiền</h3>
                            </div>
                            <div className="refund-content-admin">
                              <div className="refund-summary-admin">
                                <div className="refund-summary-item-admin">
                                  <span className="refund-summary-label-admin">Số tiền:</span>
                                  <span className="refund-summary-value-admin">{order.totalPrice.toLocaleString('vi-VN')}₫</span>
                                </div>
                                <div className="refund-summary-item-admin">
                                  <span className="refund-summary-label-admin">Thanh toán:</span>
                                  <span className="refund-summary-value-admin">
                                    {order.method === "paypal" ? "💳 PayPal" : "📱 MoMo"}
                                  </span>
                                </div>
                                {order.paypalTransactionId && (
                                  <div className="refund-summary-item-admin full-width">
                                    <span className="refund-summary-label-admin">Transaction ID:</span>
                                    <span className="refund-summary-value-admin" style={{ fontSize: '12px', wordBreak: 'break-all' }}>
                                      {order.paypalTransactionId}
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="refund-action-admin">
                                <div className="refund-action-icon-admin">💬</div>
                                <div className="refund-action-content-admin">
                                  <p className="refund-action-text-admin">Khách hàng cần liên hệ Zalo để được hoàn tiền</p>
                                  <div className="refund-zalo-info-admin">
                                    <span className="zalo-icon-admin">💬</span>
                                    <span>0914 931 123</span>
                                  </div>
                                </div>
                              </div>
                              <div className="refund-note-compact-admin">
                                <span className="note-icon-admin">ℹ️</span>
                                <span>Mã đơn: <strong>#{order._id?.slice(-8).toUpperCase()}</strong> | Khách hàng: <strong>{order.info?.fullName || "N/A"}</strong></span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Form sửa thông tin đơn hàng */}
                        {editingOrderInfoId === order._id && (
                          <div className="order-edit-form-admin">
                            <h4 style={{ marginBottom: "15px", color: "#333" }}>✏️ Sửa thông tin đơn hàng</h4>
                            
                            {/* Sửa thông tin khách hàng */}
                            <div className="form-group">
                              <label>Họ tên:</label>
                              <input
                                type="text"
                                value={orderInfoEditData.info?.fullName || ""}
                                onChange={(e) => setOrderInfoEditData({
                                  ...orderInfoEditData,
                                  info: { ...orderInfoEditData.info, fullName: e.target.value }
                                })}
                              />
                            </div>
                            <div className="form-group">
                              <label>Số điện thoại:</label>
                              <input
                                type="tel"
                                value={orderInfoEditData.info?.phone || ""}
                                onChange={(e) => setOrderInfoEditData({
                                  ...orderInfoEditData,
                                  info: { ...orderInfoEditData.info, phone: e.target.value }
                                })}
                              />
                            </div>
                            <div className="form-group">
                              <label>Địa chỉ:</label>
                              <textarea
                                rows="2"
                                value={orderInfoEditData.info?.address || ""}
                                onChange={(e) => setOrderInfoEditData({
                                  ...orderInfoEditData,
                                  info: { ...orderInfoEditData.info, address: e.target.value }
                                })}
                              />
                            </div>
                            <div className="form-group">
                              <label>Ghi chú:</label>
                              <textarea
                                rows="2"
                                value={orderInfoEditData.info?.note || ""}
                                onChange={(e) => setOrderInfoEditData({
                                  ...orderInfoEditData,
                                  info: { ...orderInfoEditData.info, note: e.target.value }
                                })}
                              />
                            </div>

                            {/* Sửa tổng tiền */}
                            <div className="form-group">
                              <label>Tổng tiền (₫):</label>
                              <input
                                type="number"
                                value={orderInfoEditData.totalPrice || 0}
                                onChange={(e) => setOrderInfoEditData({
                                  ...orderInfoEditData,
                                  totalPrice: parseFloat(e.target.value) || 0
                                })}
                              />
                            </div>

                            <div className="form-actions">
                              <button
                                onClick={async () => {
                                  try {
                                    const res = await axios.patch(
                                      `http://localhost:5000/api/admin/orders/${editingOrderInfoId}`,
                                      {
                                        info: orderInfoEditData.info,
                                        totalPrice: orderInfoEditData.totalPrice,
                                      },
                                      { headers: tokenHeader() }
                                    );
                                    setOrders(orders.map((o) => (o._id === editingOrderInfoId ? res.data.order : o)));
                                    setEditingOrderInfoId(null);
                                    setOrderInfoEditData({});
                                    alert("✅ Cập nhật đơn hàng thành công!");
                                  } catch (err) {
                                    alert(err?.response?.data?.message || err.message);
                                  }
                                }}
                                className="btn-save-card"
                              >
                                💾 Lưu thay đổi
                              </button>
                              <button
                                onClick={() => {
                                  setEditingOrderInfoId(null);
                                  setOrderInfoEditData({});
                                }}
                                className="btn-cancel-card"
                              >
                                ✕ Hủy
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= PROMO CODES ================= */}
          {activeMenu === "promo-codes" && (
            <div className="promo-code-management">
              {/* Form thêm mã khuyến mãi */}
              <div className="form-card">
                <form className="promo-code-form" onSubmit={handleAddPromoCode}>
                  <div className="form-header">
                    <h2>➕ Thêm mã khuyến mãi mới</h2>
                    <p className="form-subtitle">Tạo mã khuyến mãi để khách hàng sử dụng khi thanh toán</p>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>🎁 Mã khuyến mãi *</label>
                      <input
                        required
                        placeholder="VD: WELCOME10"
                        value={newPromoCode.code}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, code: e.target.value.toUpperCase() })}
                      />
                    </div>
                    <div className="form-group">
                      <label>📝 Mô tả</label>
                      <input
                        placeholder="Mô tả mã khuyến mãi"
                        value={newPromoCode.description}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, description: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>💰 Loại giảm giá *</label>
                      <select
                        required
                        value={newPromoCode.discountType}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, discountType: e.target.value })}
                      >
                        <option value="percentage">Phần trăm (%)</option>
                        <option value="fixed">Số tiền cố định (₫)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>💵 Giá trị giảm *</label>
                      <input
                        required
                        type="number"
                        placeholder={newPromoCode.discountType === "percentage" ? "10" : "50000"}
                        value={newPromoCode.discountValue}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, discountValue: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>🛒 Đơn hàng tối thiểu (₫)</label>
                      <input
                        type="number"
                        placeholder="0"
                        value={newPromoCode.minOrderAmount}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, minOrderAmount: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>📊 Giảm tối đa (₫) - chỉ cho %</label>
                      <input
                        type="number"
                        placeholder="Để trống = không giới hạn"
                        value={newPromoCode.maxDiscountAmount}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, maxDiscountAmount: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>📅 Ngày bắt đầu</label>
                      <input
                        type="date"
                        value={newPromoCode.startDate}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, startDate: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>📅 Ngày kết thúc *</label>
                      <input
                        required
                        type="date"
                        value={newPromoCode.endDate}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, endDate: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>🔢 Số lần sử dụng tối đa</label>
                      <input
                        type="number"
                        placeholder="Để trống = không giới hạn"
                        value={newPromoCode.usageLimit}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, usageLimit: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>✅ Trạng thái</label>
                      <select
                        value={newPromoCode.isActive ? "true" : "false"}
                        onChange={(e) => setNewPromoCode({ ...newPromoCode, isActive: e.target.value === "true" })}
                      >
                        <option value="true">Kích hoạt</option>
                        <option value="false">Vô hiệu hóa</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn-submit-form">
                    ✅ Thêm mã khuyến mãi
                  </button>
                </form>
              </div>

              {/* Danh sách mã khuyến mãi */}
              <div className="section-header">
                <h1>🎁 Danh sách mã khuyến mãi</h1>
                <div className="stats-badge">
                  <span className="stats-number">{promoCodes.length}</span>
                  <span className="stats-label">Mã khuyến mãi</span>
                </div>
              </div>
              {loadingPromoCodes ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải dữ liệu...</p>
                </div>
              ) : promoCodes.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🎁</div>
                  <p>⚠️ Chưa có mã khuyến mãi nào</p>
                </div>
              ) : (
                <div className="promo-codes-grid">
                  {promoCodes.map((pc) => {
                    const isEditing = editingPromoCodeId === pc._id;
                    const now = new Date();
                    const isExpired = new Date(pc.endDate) < now;
                    const isActive = pc.isActive && !isExpired;
                    
                    return (
                      <div key={pc._id} className="promo-code-card-admin">
                        {isEditing ? (
                          <div className="promo-code-edit-form">
                            <div className="edit-form-grid">
                              <div className="edit-form-group">
                                <label>🎁 Mã khuyến mãi</label>
                                <input
                                  value={promoCodeEditData.code || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, code: e.target.value.toUpperCase() })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>📝 Mô tả</label>
                                <input
                                  value={promoCodeEditData.description || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, description: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>💰 Loại giảm giá</label>
                                <select
                                  value={promoCodeEditData.discountType || "percentage"}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, discountType: e.target.value })}
                                >
                                  <option value="percentage">Phần trăm (%)</option>
                                  <option value="fixed">Số tiền cố định (₫)</option>
                                </select>
                              </div>
                              <div className="edit-form-group">
                                <label>💵 Giá trị giảm</label>
                                <input
                                  type="number"
                                  value={promoCodeEditData.discountValue || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, discountValue: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>🛒 Đơn hàng tối thiểu (₫)</label>
                                <input
                                  type="number"
                                  value={promoCodeEditData.minOrderAmount || 0}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, minOrderAmount: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>📊 Giảm tối đa (₫)</label>
                                <input
                                  type="number"
                                  placeholder="Để trống = không giới hạn"
                                  value={promoCodeEditData.maxDiscountAmount || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, maxDiscountAmount: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>📅 Ngày bắt đầu</label>
                                <input
                                  type="date"
                                  value={promoCodeEditData.startDate || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, startDate: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>📅 Ngày kết thúc</label>
                                <input
                                  type="date"
                                  value={promoCodeEditData.endDate || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, endDate: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>🔢 Số lần sử dụng tối đa</label>
                                <input
                                  type="number"
                                  placeholder="Để trống = không giới hạn"
                                  value={promoCodeEditData.usageLimit || ""}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, usageLimit: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>✅ Trạng thái</label>
                                <select
                                  value={promoCodeEditData.isActive ? "true" : "false"}
                                  onChange={(e) => setPromoCodeEditData({ ...promoCodeEditData, isActive: e.target.value === "true" })}
                                >
                                  <option value="true">Kích hoạt</option>
                                  <option value="false">Vô hiệu hóa</option>
                                </select>
                              </div>
                            </div>
                            <div className="edit-form-actions">
                              <button className="btn-save-card" onClick={handleUpdatePromoCode}>
                                💾 Lưu
                              </button>
                              <button className="btn-cancel-card" onClick={() => { setEditingPromoCodeId(null); setPromoCodeEditData({}); }}>
                                ✕ Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="promo-code-card-content">
                              <div className="promo-code-header">
                                <div className="promo-code-badge">
                                  <span className="promo-code-value">{pc.code}</span>
                                  {isActive ? (
                                    <span className="status-badge-active">✅ Hoạt động</span>
                                  ) : (
                                    <span className="status-badge-inactive">❌ Không hoạt động</span>
                                  )}
                                </div>
                                {pc.description && (
                                  <p className="promo-code-description">{pc.description}</p>
                                )}
                              </div>
                              <div className="promo-code-details">
                                <div className="promo-code-detail-item">
                                  <span className="detail-label">Loại giảm:</span>
                                  <span className="detail-value">
                                    {pc.discountType === "percentage" ? `${pc.discountValue}%` : `${pc.discountValue.toLocaleString('vi-VN')}₫`}
                                  </span>
                                </div>
                                {pc.minOrderAmount > 0 && (
                                  <div className="promo-code-detail-item">
                                    <span className="detail-label">Đơn tối thiểu:</span>
                                    <span className="detail-value">{pc.minOrderAmount.toLocaleString('vi-VN')}₫</span>
                                  </div>
                                )}
                                {pc.maxDiscountAmount && (
                                  <div className="promo-code-detail-item">
                                    <span className="detail-label">Giảm tối đa:</span>
                                    <span className="detail-value">{pc.maxDiscountAmount.toLocaleString('vi-VN')}₫</span>
                                  </div>
                                )}
                                <div className="promo-code-detail-item">
                                  <span className="detail-label">Ngày hết hạn:</span>
                                  <span className="detail-value">{new Date(pc.endDate).toLocaleDateString('vi-VN')}</span>
                                </div>
                                {pc.usageLimit && (
                                  <div className="promo-code-detail-item">
                                    <span className="detail-label">Đã dùng:</span>
                                    <span className="detail-value">{pc.usedCount || 0} / {pc.usageLimit}</span>
                                  </div>
                                )}
                                {!pc.usageLimit && (
                                  <div className="promo-code-detail-item">
                                    <span className="detail-label">Đã dùng:</span>
                                    <span className="detail-value">{pc.usedCount || 0} lần (không giới hạn)</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="promo-code-actions">
                              <button className="btn-edit-card" onClick={() => startEditPromoCode(pc)}>
                                ✏️ Sửa
                              </button>
                              <button className="btn-delete-card" onClick={() => handleDeletePromoCode(pc._id)}>
                                🗑️ Xóa
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= BLOG ================= */}
          {activeMenu === "blogs" && (
            <div className="blog-management">
              {/* Form thêm blog */}
              <div className="form-card">
                <form className="blog-form" onSubmit={handleAddBlog}>
                  <div className="form-header">
                    <h2>➕ Thêm blog mới</h2>
                    <p className="form-subtitle">Tạo bài viết blog để chia sẻ với khách hàng</p>
                  </div>
                  <div className="form-grid">
                    <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                      <label>📝 Tiêu đề *</label>
                      <input
                        required
                        placeholder="VD: Cách pha cà phê ngon nhất"
                        value={newBlog.title}
                        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                      <label>🖼️ URL ảnh</label>
                      <input
                        placeholder="https://example.com/image.jpg"
                        value={newBlog.image}
                        onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                      <label>📄 Tóm tắt (excerpt)</label>
                      <textarea
                        rows="3"
                        placeholder="Mô tả ngắn gọn về blog (tối đa 300 ký tự)"
                        value={newBlog.excerpt}
                        onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                      />
                    </div>
                    <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                      <label>📝 Nội dung *</label>
                      <textarea
                        required
                        rows="10"
                        placeholder="Nội dung bài viết..."
                        value={newBlog.content}
                        onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>👤 Tác giả</label>
                      <input
                        value={newBlog.author}
                        onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>📂 Danh mục</label>
                      <select
                        value={newBlog.category}
                        onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                      >
                        <option value="tin-tuc">Tin tức</option>
                        <option value="huong-dan">Hướng dẫn</option>
                        <option value="cong-thuc">Công thức</option>
                        <option value="kinh-nghiem">Kinh nghiệm</option>
                        <option value="san-pham">Sản phẩm</option>
                        <option value="khac">Khác</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>🏷️ Tags (phân cách bằng dấu phẩy)</label>
                      <input
                        placeholder="cà phê, pha chế, hướng dẫn"
                        value={newBlog.tags}
                        onChange={(e) => setNewBlog({ ...newBlog, tags: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>✅ Trạng thái</label>
                      <select
                        value={newBlog.isPublished ? "true" : "false"}
                        onChange={(e) => setNewBlog({ ...newBlog, isPublished: e.target.value === "true" })}
                      >
                        <option value="false">Bản nháp</option>
                        <option value="true">Đã xuất bản</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>⭐ Nổi bật</label>
                      <select
                        value={newBlog.featured ? "true" : "false"}
                        onChange={(e) => setNewBlog({ ...newBlog, featured: e.target.value === "true" })}
                      >
                        <option value="false">Không</option>
                        <option value="true">Có</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="btn-submit-form">
                    ✅ Thêm blog
                  </button>
                </form>
              </div>

              {/* Danh sách blog */}
              <div className="section-header">
                <h1>📝 Danh sách blog</h1>
                <div className="stats-badge">
                  <span className="stats-number">{blogs.length}</span>
                  <span className="stats-label">Blog</span>
                </div>
              </div>
              {loadingBlogs ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải dữ liệu...</p>
                </div>
              ) : blogs.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <p>⚠️ Chưa có blog nào</p>
                </div>
              ) : (
                <div className="blogs-grid">
                  {blogs.map((blog) => {
                    const isEditing = editingBlogId === blog._id;
                    return (
                      <div key={blog._id} className="blog-card-admin">
                        {isEditing ? (
                          <div className="blog-edit-form">
                            <div className="edit-form-grid">
                              <div className="edit-form-group" style={{ gridColumn: "1 / -1" }}>
                                <label>📝 Tiêu đề</label>
                                <input
                                  value={blogEditData.title || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, title: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group" style={{ gridColumn: "1 / -1" }}>
                                <label>🖼️ URL ảnh</label>
                                <input
                                  value={blogEditData.image || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, image: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group" style={{ gridColumn: "1 / -1" }}>
                                <label>📄 Tóm tắt</label>
                                <textarea
                                  rows="3"
                                  value={blogEditData.excerpt || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, excerpt: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group" style={{ gridColumn: "1 / -1" }}>
                                <label>📝 Nội dung</label>
                                <textarea
                                  rows="10"
                                  value={blogEditData.content || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, content: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>👤 Tác giả</label>
                                <input
                                  value={blogEditData.author || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, author: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>📂 Danh mục</label>
                                <select
                                  value={blogEditData.category || "tin-tuc"}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, category: e.target.value })}
                                >
                                  <option value="tin-tuc">Tin tức</option>
                                  <option value="huong-dan">Hướng dẫn</option>
                                  <option value="cong-thuc">Công thức</option>
                                  <option value="kinh-nghiem">Kinh nghiệm</option>
                                  <option value="san-pham">Sản phẩm</option>
                                  <option value="khac">Khác</option>
                                </select>
                              </div>
                              <div className="edit-form-group">
                                <label>🏷️ Tags</label>
                                <input
                                  value={blogEditData.tags || ""}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, tags: e.target.value })}
                                />
                              </div>
                              <div className="edit-form-group">
                                <label>✅ Trạng thái</label>
                                <select
                                  value={blogEditData.isPublished ? "true" : "false"}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, isPublished: e.target.value === "true" })}
                                >
                                  <option value="false">Bản nháp</option>
                                  <option value="true">Đã xuất bản</option>
                                </select>
                              </div>
                              <div className="edit-form-group">
                                <label>⭐ Nổi bật</label>
                                <select
                                  value={blogEditData.featured ? "true" : "false"}
                                  onChange={(e) => setBlogEditData({ ...blogEditData, featured: e.target.value === "true" })}
                                >
                                  <option value="false">Không</option>
                                  <option value="true">Có</option>
                                </select>
                              </div>
                            </div>
                            <div className="edit-form-actions">
                              <button className="btn-save-card" onClick={handleUpdateBlog}>
                                💾 Lưu
                              </button>
                              <button className="btn-cancel-card" onClick={() => { setEditingBlogId(null); setBlogEditData({}); }}>
                                ✕ Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="blog-card-content">
                              <div className="blog-header">
                                <h3 className="blog-title">{blog.title}</h3>
                                <div className="blog-badges">
                                  {blog.isPublished ? (
                                    <span className="status-badge-active">✅ Đã xuất bản</span>
                                  ) : (
                                    <span className="status-badge-inactive">📝 Bản nháp</span>
                                  )}
                                  {blog.featured && (
                                    <span className="status-badge-featured">⭐ Nổi bật</span>
                                  )}
                                </div>
                              </div>
                              {blog.image && (
                                <div className="blog-image-preview">
                                  <img src={blog.image} alt={blog.title} />
                                </div>
                              )}
                              {blog.excerpt && (
                                <p className="blog-excerpt">{blog.excerpt}</p>
                              )}
                              <div className="blog-details">
                                <div className="blog-detail-item">
                                  <span className="detail-label">Tác giả:</span>
                                  <span className="detail-value">{blog.author}</span>
                                </div>
                                <div className="blog-detail-item">
                                  <span className="detail-label">Danh mục:</span>
                                  <span className="detail-value">{blog.category}</span>
                                </div>
                                {blog.tags && blog.tags.length > 0 && (
                                  <div className="blog-detail-item">
                                    <span className="detail-label">Tags:</span>
                                    <span className="detail-value">{blog.tags.join(", ")}</span>
                                  </div>
                                )}
                                <div className="blog-detail-item">
                                  <span className="detail-label">Lượt xem:</span>
                                  <span className="detail-value">{blog.views || 0}</span>
                                </div>
                                <div className="blog-detail-item">
                                  <span className="detail-label">Ngày tạo:</span>
                                  <span className="detail-value">{new Date(blog.createdAt).toLocaleDateString('vi-VN')}</span>
                                </div>
                              </div>
                            </div>
                            <div className="blog-actions">
                              <button className="btn-edit-card" onClick={() => startEditBlog(blog)}>
                                ✏️ Sửa
                              </button>
                              <button className="btn-delete-card" onClick={() => handleDeleteBlog(blog._id)}>
                                🗑️ Xóa
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================= REVIEWS ================= */}
          {activeMenu === "reviews" && (
            <div className="reviews-management">
              <div className="section-header">
                <h1>⭐ Quản lý Đánh giá</h1>
                <div className="stats-badge">
                  <span className="stats-number">{reviews.length}</span>
                  <span className="stats-label">Đánh giá</span>
                </div>
              </div>
              {loadingReviews ? (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Đang tải dữ liệu...</p>
                </div>
              ) : reviews.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">⭐</div>
                  <p>⚠️ Chưa có đánh giá nào</p>
                </div>
              ) : (
                <div className="reviews-list-admin">
                  {reviews.map((review) => (
                    <div key={review._id} className="review-card-admin">
                      <div className="review-header-admin">
                        <div className="review-user-section">
                          <div className="review-user-avatar-admin">
                            {review.userName?.charAt(0).toUpperCase() || "U"}
                          </div>
                          <div className="review-user-info-admin">
                            <div className="review-user-name-admin">
                              <strong>{review.userInfo?.name || review.userName || "Người dùng"}</strong>
                              {(review.userInfo?.email || review.userEmail) && (
                                <span className="review-user-email">
                                  {" "}({review.userInfo?.email || review.userEmail})
                                </span>
                              )}
                            </div>
                            {review.userInfo?.phone && (
                              <div className="review-user-phone">
                                SĐT: {review.userInfo.phone}
                              </div>
                            )}
                            <div className="review-user-id">
                              User ID: {review.userId}
                            </div>
                            <div className="review-date-admin">
                              {new Date(review.createdAt).toLocaleString('vi-VN', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </div>
                          </div>
                        </div>
                        <div className="review-rating-admin">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={star <= review.rating ? "star-filled-admin" : "star-empty-admin"}
                            >
                              ⭐
                            </span>
                          ))}
                          <span className="rating-number-admin">{review.rating}/5</span>
                        </div>
                      </div>

                      {review.comment && (
                        <div className="review-comment-admin">
                          <strong>Nhận xét:</strong>
                          <p>{review.comment}</p>
                        </div>
                      )}

                      <div className="review-details-admin">
                        <div className="review-detail-section">
                          <h4>📦 Thông tin đơn hàng</h4>
                          <div className="review-detail-item">
                            <span className="detail-label">Mã đơn hàng:</span>
                            <span className="detail-value">
                              #{review.orderId?._id?.slice(-8).toUpperCase() || "N/A"}
                            </span>
                          </div>
                          {review.orderId?.createdAt && (
                            <div className="review-detail-item">
                              <span className="detail-label">Ngày đặt hàng:</span>
                              <span className="detail-value">
                                {new Date(review.orderId.createdAt).toLocaleDateString('vi-VN')}
                              </span>
                            </div>
                          )}
                          {review.orderId?.info && (
                            <>
                              <div className="review-detail-item">
                                <span className="detail-label">Người nhận:</span>
                                <span className="detail-value">{review.orderId.info.fullName || "N/A"}</span>
                              </div>
                              <div className="review-detail-item">
                                <span className="detail-label">Số điện thoại:</span>
                                <span className="detail-value">{review.orderId.info.phone || "N/A"}</span>
                              </div>
                              <div className="review-detail-item">
                                <span className="detail-label">Địa chỉ:</span>
                                <span className="detail-value">{review.orderId.info.address || "N/A"}</span>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="review-detail-section">
                          <h4>☕ Thông tin sản phẩm</h4>
                          {review.productId ? (
                            <>
                              <div className="review-product-info-admin">
                                {review.productId.image && (
                                  <img
                                    src={review.productId.image}
                                    alt={review.productId.name}
                                    className="review-product-image-admin"
                                  />
                                )}
                                <div className="review-product-details-admin">
                                  <div className="review-detail-item">
                                    <span className="detail-label">Tên sản phẩm:</span>
                                    <span className="detail-value">{review.productId.name || "N/A"}</span>
                                  </div>
                                  {review.productId.brand && (
                                    <div className="review-detail-item">
                                      <span className="detail-label">Thương hiệu:</span>
                                      <span className="detail-value">{review.productId.brand}</span>
                                    </div>
                                  )}
                                  <div className="review-detail-item">
                                    <span className="detail-label">Product ID:</span>
                                    <span className="detail-value">{review.productId._id}</span>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            <div className="review-detail-item">
                              <span className="detail-label">Product ID:</span>
                              <span className="detail-value">{review.productId || "N/A"}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="review-admin-actions">
                        <button
                          className="btn-delete-review-admin"
                          onClick={() => handleDeleteReviewAdmin(review._id)}
                        >
                          🗑️ Xóa đánh giá
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
