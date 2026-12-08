import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
        // Xử lý lỗi khi backend không chạy
        configure: (proxy, _options) => {
          proxy.on("proxyReq", (proxyReq, req, res) => {
            // Thêm headers cho ngrok nếu cần
            if (req.headers["ngrok-skip-browser-warning"]) {
              proxyReq.setHeader("ngrok-skip-browser-warning", "true");
            }
          });
          proxy.on("proxyRes", (proxyRes, req, res) => {
            // Đảm bảo CORS headers được forward
            const origin = req.headers.origin;
            if (origin) {
              proxyRes.headers["Access-Control-Allow-Origin"] = origin;
              proxyRes.headers["Access-Control-Allow-Credentials"] = "true";
            }
          });
          proxy.on("error", (err, req, res) => {
            console.error("❌ [Vite Proxy] Error:", err.message);
            if (err.code === "ECONNREFUSED") {
              console.error("💡 Backend server không chạy! Hãy chạy: cd server && npm run dev");
              if (res && !res.headersSent) {
                res.writeHead(503, {
                  "Content-Type": "application/json",
                });
                res.end(JSON.stringify({
                  message: "Backend server không chạy",
                  error: "ECONNREFUSED",
                  hint: "Hãy khởi động backend server: cd server && npm run dev"
                }));
              }
            }
          });
        },
      },
    },
  },
});
