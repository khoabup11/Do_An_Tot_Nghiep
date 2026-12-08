import React, { useState, useEffect, useRef } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./AICoffeePage.css";

// ⚙️ Cấu hình markdown
marked.setOptions({ breaks: true, gfm: true });

export default function AICoffeePage() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const token = localStorage.getItem("token");
  const answerRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // 🧹 Chuyển markdown → HTML sạch
  const formatAnswerHtml = (text = "") => {
    const cleanedText = text.replace(/💡\s*Gợi[\s\S]*$/i, "").trim();
    return DOMPurify.sanitize(marked.parse(cleanedText));
  };

  // ✂️ Xem trước ngắn
  const plainPreview = (html, max = 140) => {
    const stripped = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] })
      .replace(/\s+/g, " ")
      .trim();
    return stripped.length <= max ? stripped : stripped.slice(0, max) + "...";
  };

  // 🧠 Lấy lịch sử
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res = await api.get("/ai/history", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data;
        if (data.success && Array.isArray(data.history)) {
          const mapped = data.history.map((item) => ({
            id: item._id || item.id,
            question: item.question,
            answerHtml: formatAnswerHtml(item.answer),
            suggestions: item.suggestions || [], // 🔹 giữ nguyên suggestions
            ts: item.createdAt || Date.now(),
          }));
          setHistory(mapped);
          if (mapped.length > 0) setSelectedIndex(0);
        }
      } catch (err) {
        console.error("❌ Lỗi tải lịch sử:", err);
      }
    })();
  }, [token]);

  // Scroll khi chọn câu trả lời
  useEffect(() => {
    answerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedIndex]);

  // Scroll khi có câu trả lời mới
  useEffect(() => {
    if (history.length === 0) return;
    answerRef.current?.scrollTo({
      top: answerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history]);

  // 🚀 Gửi yêu cầu AI
  const handleAskAI = async () => {
    if (!input.trim()) return alert("⚠️ Vui lòng nhập định lượng hoặc yêu cầu!");
    if (!token) return alert("⚠️ Bạn cần đăng nhập!");
    setLoading(true);

    try {
      const res = await api.post("/ai/make-coffee", 
        { prompt: input },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = res.data;
      if (!data.success) throw new Error(data.message || "❌ Lỗi backend");

      const newItem = {
        id: data.chat?._id || Date.now(),
        question: input.trim(),
        answerHtml: formatAnswerHtml(data.chat?.answer || data.message),
        suggestions: data.chat?.suggestions || [], // 🔹 SỬA: lấy từ chat.suggestions
        ts: Date.now(),
      };

      setHistory((prev) => {
        const updated = [...prev, newItem];
        setSelectedIndex(updated.length - 1);
        return updated;
      });
      setInput("");
      inputRef.current?.focus();
    } catch (err) {
      console.error("❌ Lỗi khi gọi API:", err);
      const errorItem = {
        id: Date.now(),
        question: input.trim(),
        answerHtml: formatAnswerHtml("❌ Có lỗi khi kết nối server."),
        suggestions: [],
        ts: Date.now(),
      };
      setHistory((prev) => {
        const updated = [...prev, errorItem];
        setSelectedIndex(updated.length - 1);
        return updated;
      });
      setInput("");
      inputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = (idx) => setSelectedIndex(idx);

  const handleProductClick = (product) => {
    if (!product) return;
    if (product.id || product._id) return navigate(`/product/${product.id || product._id}`);
    if (product.slug) return navigate(`/product/${product.slug}`);
    alert("⚠️ Không tìm thấy thông tin sản phẩm để hiển thị chi tiết!");
  };

  const clearHistory = async () => {
    if (!token) return alert("⚠️ Bạn cần đăng nhập!");
    if (!window.confirm("⚠️ Bạn có chắc muốn xóa toàn bộ lịch sử?")) return;
    try {
      const res = await api.delete("/ai/history", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data;
      if (data.success) {
        setHistory([]);
        setSelectedIndex(null);
        alert("✅ Đã xóa lịch sử thành công!");
      } else alert("❌ Không thể xóa lịch sử: " + data.message);
    } catch (err) {
      console.error("❌ Lỗi xóa lịch sử:", err);
      alert("❌ Lỗi server khi xóa lịch sử");
    }
  };

  return (
    <div className="ai-coffee-page">
      {/* Hero Section */}
      <div className="ai-hero-section">
        <div className="ai-hero-content">
          <h1 className="ai-hero-title">🤖 AI Pha Cà Phê Theo Định Lượng</h1>
          <p className="ai-hero-subtitle">
            Nhập định lượng hoặc sở thích của bạn, AI sẽ đưa ra công thức pha chế chuyên nghiệp và phù hợp nhất
          </p>
        </div>
      </div>

      <div className="ai-coffee-chat">
        {/* Sidebar lịch sử */}
        <aside className="chat-history" aria-label="Lịch sử hỏi đáp">
          <div className="history-header">
            <h3>📜 Lịch sử trò chuyện</h3>
            {history.length > 0 && (
              <button className="clear-btn" onClick={clearHistory} title="Xóa lịch sử">
                🗑️ Xóa
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <div className="empty-history">
              <div className="empty-icon">💬</div>
              <p>Chưa có cuộc trò chuyện nào</p>
              <p className="empty-hint">Hãy hỏi AI để bắt đầu!</p>
            </div>
          ) : (
            <ul className="history-list">
              {history.map((item, idx) => (
                <li
                  key={item.id}
                  className={`history-item ${selectedIndex === idx ? "active" : ""}`}
                  onClick={() => handleSelectHistory(idx)}
                >
                  <div className="history-q">💭 {item.question}</div>
                  <div className="history-preview">{plainPreview(item.answerHtml)}</div>
                  <div className="history-time">{new Date(item.ts).toLocaleDateString('vi-VN')}</div>
                </li>
              ))}
            </ul>
          )}
        </aside>

        {/* Khung chat */}
        <main className="chat-box">
          <header className="chat-header">
            <h2>☕ Trợ lý AI Barista</h2>
            <p className="chat-sub">
              Nhập định lượng hoặc sở thích, AI sẽ đưa ra công thức pha chế phù hợp.
            </p>
          </header>

        {/* Khu vực hiển thị câu trả lời */}
        <div className="ai-selected-answer" ref={answerRef}>
          {selectedIndex === null || !history[selectedIndex] ? (
            <div className="placeholder">
              <div className="placeholder-icon">☕</div>
              <h3>Chào mừng đến với AI Barista!</h3>
              <p>Nhập định lượng hoặc yêu cầu của bạn vào ô bên dưới, AI sẽ đưa ra công thức pha chế chuyên nghiệp.</p>
              <div className="placeholder-examples">
                <strong>Ví dụ:</strong>
                <ul>
                  <li>"Tôi muốn pha 2 ly cà phê sữa đá"</li>
                  <li>"Công thức pha cà phê phin truyền thống"</li>
                  <li>"Cách pha cà phê đen không đắng"</li>
                </ul>
              </div>
            </div>
          ) : (
            <>
              <div className="selected-header">
                <div className="selected-header-icon">💭</div>
                <div className="selected-header-content">
                  <strong>Yêu cầu của bạn:</strong>
                  <span className="selected-question">{history[selectedIndex].question}</span>
                </div>
              </div>
              <div
                className="selected-answer"
                // ✅ SECURITY: answerHtml đã được sanitize trong formatAnswerHtml
                // DOMPurify.sanitize() đã được gọi, nhưng sanitize thêm một lần nữa để đảm bảo
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(history[selectedIndex].answerHtml) }}
              />
              {history[selectedIndex].suggestions?.length > 0 && (
                <div className="suggested-products">
                  <div className="suggested-header">
                    <strong>💡 Gợi ý sản phẩm phù hợp</strong>
                  </div>
                  <div className="suggested-grid">
                    {Array.from(
                      new Map(history[selectedIndex].suggestions.map((p) => [p.id, p])).values()
                    ).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => handleProductClick(p)}
                        className="suggested-item"
                      >
                        <span className="suggested-item-icon">☕</span>
                        <span className="suggested-item-name">{p.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Ô nhập liệu */}
        <div className="chat-input">
          <div className="input-wrapper">
            <textarea
              ref={inputRef}
              rows="3"
              placeholder="Ví dụ: Tôi muốn pha 2 ly cà phê sữa đá, hoặc công thức pha cà phê phin truyền thống..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                  e.preventDefault();
                  handleAskAI();
                }
              }}
              className="ai-coffee-input"
              disabled={loading}
            />
            <div className="input-hint">
              <span>💡 Nhấn Ctrl+Enter để gửi nhanh</span>
            </div>
          </div>
          <button onClick={handleAskAI} disabled={loading || !input.trim()} className="ai-coffee-btn">
            {loading ? (
              <>
                <span className="btn-spinner">⏳</span>
                <span>Đang xử lý...</span>
              </>
            ) : (
              <>
                <span>👉</span>
                <span>Hỏi AI</span>
              </>
            )}
          </button>
        </div>
      </main>
      </div>
    </div>
  );
}
