import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./BlogPage.css";

export default function BlogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [featured, setFeatured] = useState(false);

  // Nếu có id, hiển thị chi tiết blog
  useEffect(() => {
    if (id) {
      fetchBlogDetail(id);
    } else {
      fetchBlogs();
    }
  }, [id, category, featured]);

  const fetchBlogDetail = async (blogId) => {
    setLoading(true);
    try {
      const res = await api.get(`/public/blogs/${blogId}`);
      setBlog(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi tải blog:", err);
      alert("Không tìm thấy blog!");
      navigate("/blog");
    } finally {
      setLoading(false);
    }
  };

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.append("category", category);
      if (featured) params.append("featured", "true");
      params.append("limit", "12");

      const res = await api.get(`/public/blogs?${params.toString()}`);
      setBlogs(res.data?.blogs || []);
    } catch (err) {
      console.error("❌ Lỗi khi tải danh sách blog:", err);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const categoryMap = {
    "tin-tuc": "Tin tức",
    "huong-dan": "Hướng dẫn",
    "cong-thuc": "Công thức",
    "kinh-nghiem": "Kinh nghiệm",
    "san-pham": "Sản phẩm",
    "khac": "Khác",
  };

  if (loading) {
    return (
      <div className="blog-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Đang tải...</p>
        </div>
      </div>
    );
  }

  // Trang chi tiết blog
  if (id && blog) {
    return (
      <div className="blog-page blog-detail-page">
        <button className="btn-back" onClick={() => navigate("/blog")}>
          ← Quay lại
        </button>
        <article className="blog-article">
          <header className="blog-article-header">
            <h1 className="blog-article-title">{blog.title}</h1>
            <div className="blog-article-meta">
              <span className="blog-meta-item">👤 {blog.author}</span>
              <span className="blog-meta-item">📅 {new Date(blog.createdAt).toLocaleDateString('vi-VN')}</span>
              <span className="blog-meta-item">👁️ {blog.views || 0} lượt xem</span>
              {blog.category && (
                <span className="blog-category-badge">{categoryMap[blog.category] || blog.category}</span>
              )}
              {blog.featured && <span className="blog-featured-badge">⭐ Nổi bật</span>}
            </div>
            {blog.image && (
              <div className="blog-article-image">
                <img src={blog.image} alt={blog.title} />
              </div>
            )}
          </header>
          <div className="blog-article-content">
            {blog.excerpt && (
              <div className="blog-excerpt-box">
                <p>{blog.excerpt}</p>
              </div>
            )}
            <div className="blog-content-text">
              {blog.content.split('\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {blog.tags && blog.tags.length > 0 && (
              <div className="blog-tags">
                <strong>Tags: </strong>
                {blog.tags.map((tag, idx) => (
                  <span key={idx} className="blog-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    );
  }

  // Trang danh sách blog
  return (
    <div className="blog-page blog-list-page">
      <div className="blog-page-header">
        <h1>📝 Blog</h1>
        <p className="blog-page-subtitle">Chia sẻ kiến thức và kinh nghiệm về cà phê</p>
      </div>

      <div className="blog-filters">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="blog-filter-select"
        >
          <option value="">Tất cả danh mục</option>
          {Object.entries(categoryMap).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <label className="blog-filter-checkbox">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          <span>⭐ Chỉ hiển thị nổi bật</span>
        </label>
      </div>

      {blogs.length === 0 ? (
        <div className="blog-empty-state">
          <div className="empty-icon">📝</div>
          <p>Chưa có blog nào</p>
        </div>
      ) : (
        <div className="blogs-list">
          {blogs.map((b) => (
            <Link key={b._id} to={`/blog/${b._id}`} className="blog-card">
              {b.image && (
                <div className="blog-card-image">
                  <img src={b.image} alt={b.title} />
                </div>
              )}
              <div className="blog-card-content">
                <div className="blog-card-header">
                  <h3 className="blog-card-title">{b.title}</h3>
                  {b.featured && <span className="blog-featured-badge-small">⭐</span>}
                </div>
                {b.excerpt && (
                  <p className="blog-card-excerpt">{b.excerpt}</p>
                )}
                <div className="blog-card-meta">
                  <span>👤 {b.author}</span>
                  <span>📅 {new Date(b.createdAt).toLocaleDateString('vi-VN')}</span>
                  <span>👁️ {b.views || 0}</span>
                  {b.category && (
                    <span className="blog-category-badge-small">
                      {categoryMap[b.category] || b.category}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

