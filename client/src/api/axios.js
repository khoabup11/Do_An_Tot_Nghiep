import axios from "axios";

// Đảm bảo baseURL luôn chuẩn, có /api ở cuối
// LUÔN dùng Vite proxy để tránh CORS issues với ngrok
// Vite proxy: /api → http://localhost:5000/api (tự động xử lý CORS)
const BASE_URL = "/api"; // Force dùng Vite proxy, bỏ qua VITE_API_URL để tránh CORS

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // bật nếu backend dùng cookie/session
  headers: { 
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true" // Header cho ngrok
  },
});

// Request interceptor - Tự động thêm token vào header
api.interceptors.request.use(
  (config) => {
    // Lấy token từ localStorage và thêm vào header
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(
      "📡 Axios Request:",
      config.method?.toUpperCase(),
      `${config.baseURL}${config.url}`
    );
    return config;
  },
  (error) => {
    console.error("❌ Axios Request Error:", error.message);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(
      "✅ Axios Response:",
      response.status,
      `${response.config.baseURL}${response.config.url}`
    );
    return response;
  },
  (error) => {
    if (error.response) {
      console.error(
        "❌ Axios Response Error:",
        error.response.status,
        error.response.data,
        `${error.config?.baseURL}${error.config?.url}`
      );
    } else {
      // Network error - có thể là backend chưa chạy
      if (error.code === "ECONNREFUSED" || error.message.includes("ECONNREFUSED")) {
        console.error("❌ Axios Network Error: Backend server không chạy hoặc không kết nối được");
        console.error("💡 Hãy kiểm tra:");
        console.error("   1. Backend server có đang chạy trên port 5000 không?");
        console.error("   2. Chạy: cd server && npm run dev");
        console.error("   3. Kiểm tra MongoDB có đang chạy không?");
        
        // Hiển thị alert cho user
        if (typeof window !== "undefined") {
          setTimeout(() => {
            alert("⚠️ Không thể kết nối đến server!\n\nVui lòng:\n1. Kiểm tra backend server có đang chạy\n2. Chạy: cd server && npm run dev\n3. Kiểm tra MongoDB");
          }, 100);
        }
      } else {
        console.error("❌ Axios Network Error:", error.message);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
