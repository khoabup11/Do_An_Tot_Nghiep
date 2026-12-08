require("dotenv").config();
const express = require("express");
const cors = require("cors");
const router = express.Router();
const Product = require("../models/Product");
const mongoose = require("mongoose");

// ===== CORS middleware riêng cho router này =====
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  process.env.CLIENT_URL,
  /^http:\/\/localhost:\d+$/, // Cho phép tất cả localhost ports
  /^https:\/\/.+\.ngrok-free\.(app|dev)$/  // match ngrok subdomain
];

// Helper function để check origin
const isOriginAllowed = (origin) => {
  if (!origin) return true;
  return allowedOrigins.some(o =>
    typeof o === "string" ? o === origin : o instanceof RegExp && o.test(origin)
  );
};

// Preflight handler cho router này - dùng middleware thay vì route pattern
router.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    const origin = req.headers.origin;
    console.log(`🔄 [Public Preflight] OPTIONS request from: ${origin}`);
    if (isOriginAllowed(origin)) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
      res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization, ngrok-skip-browser-warning");
      res.header("Access-Control-Allow-Credentials", "true");
      res.header("Access-Control-Max-Age", "86400");
      console.log(`✅ [Public Preflight] Allowed: ${origin}`);
      return res.sendStatus(200);
    }
    console.error(`❌ [Public Preflight] Blocked: ${origin}`);
    return res.sendStatus(403);
  }
  next();
});

const corsOptions = {
  origin: function(origin, callback) {
    if (isOriginAllowed(origin)) {
      callback(null, true);
    } else {
      console.error(`❌ [Public CORS] Origin blocked: ${origin}`);
      callback(new Error(`Origin ${origin} not allowed by CORS`), false);
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Origin",
    "X-Requested-With",
    "Content-Type",
    "Accept",
    "Authorization",
    "ngrok-skip-browser-warning"
  ],
  exposedHeaders: ["Content-Type", "Authorization"],
  preflightContinue: false,
  optionsSuccessStatus: 200
};

// Áp dụng CORS cho toàn router (bao gồm preflight)
router.use(cors(corsOptions));

// ===== Routes =====

router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().lean();
    res.status(200).json(products);
  } catch (err) {
    console.error("❌ Lỗi lấy sản phẩm:", err);
    res.status(500).json({ message: "Lỗi server khi lấy sản phẩm", error: err.message });
  }
});

router.get("/products/category/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const products = await Product.find({ category: slug }).lean();
    res.status(200).json(products);
  } catch (err) {
    console.error("❌ Lỗi lấy sản phẩm theo category:", err);
    res.status(500).json({ message: "Lỗi khi lấy sản phẩm theo category", error: err.message });
  }
});

router.get("/products/detail/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📦 Fetching product: ${id}`);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID sản phẩm không hợp lệ" });
    }

    const product = await Product.findById(id).lean();
    if (!product) return res.status(404).json({ message: "Sản phẩm không tồn tại" });

    res.status(200).json(product);
  } catch (err) {
    console.error("❌ Lỗi lấy chi tiết sản phẩm:", err);
    res.status(500).json({ message: "Lỗi server khi lấy chi tiết sản phẩm", error: err.message });
  }
});

router.get("/products/search/:name", async (req, res) => {
  try {
    const name = decodeURIComponent(req.params.name);
    const products = await Product.find({ name: { $regex: name, $options: "i" } }).lean();

    const seen = new Set();
    const uniqueProducts = products.filter((p) => {
      if (seen.has(p._id.toString())) return false;
      seen.add(p._id.toString());
      return true;
    });

    if (!uniqueProducts.length)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm phù hợp" });

    res.status(200).json(uniqueProducts);
  } catch (err) {
    console.error("❌ Lỗi tìm sản phẩm theo tên:", err);
    res.status(500).json({ message: "Lỗi khi tìm sản phẩm theo tên", error: err.message });
  }
});

// ================== BLOG ROUTES ==================
const { getAllBlogs, getBlogById } = require("../controllers/blogController");

// Lấy tất cả blog (public - chỉ published)
router.get("/blogs", getAllBlogs);

// Lấy blog theo ID hoặc slug (public)
router.get("/blogs/:id", getBlogById);

module.exports = router;
