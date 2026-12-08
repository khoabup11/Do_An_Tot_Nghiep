const mongoose = require("mongoose");
const ChatHistory = require("../models/ChatHistory");
const Product = require("../models/Product");
require("dotenv").config();

// ✅ Import fetch
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

// 🔹 Hàm trộn ngẫu nhiên mảng
const shuffleArray = (array) =>
  array
    .map((v) => ({ v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ v }) => v);

// 🔹 Loại trùng theo id
const uniqueProducts = (products) => {
  const seen = new Set();
  return products.filter((p) => {
    const id = p._id?.toString();
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
};

// =============================================
// ✅ POST /api/ai/make-coffee
// =============================================
const makeCoffee = async (req, res) => {
  try {
    const { prompt, categorySlug } = req.body;
    const userId = req.user?._id;

    if (!prompt?.trim())
      return res.status(400).json({
        success: false,
        message: "⚠️ Vui lòng nhập yêu cầu pha cà phê.",
      });

    if (!userId || !mongoose.Types.ObjectId.isValid(userId))
      return res.status(401).json({
        success: false,
        message: "⚠️ Người dùng chưa được xác thực.",
      });

    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey)
      return res.status(500).json({
        success: false,
        message: "❌ Thiếu GOOGLE_API_KEY trong file .env.",
      });

    // 🧠 Prompt gửi đến AI
    const fullPrompt = `
Bạn là **Barista AI chuyên nghiệp** tại **DeliCoffee**, có hơn 10 năm kinh nghiệm.
Khách hàng hỏi: **"${prompt}"**

🧠 Nhiệm vụ:
- Trả lời **bằng tiếng Việt**, **rõ ràng và chi tiết nhất có thể**.
- Giữ nguyên **định dạng Markdown** để hiển thị đẹp.
- Không tự thêm phần "💡 Gợi ý sản phẩm", chỉ trả lời hướng dẫn pha chế.
`;

    // 🔸 Hàm lấy danh sách models có sẵn từ API
    const getAvailableModels = async () => {
      const endpoints = ["v1beta", "v1"];
      const availableModels = [];

      for (const endpoint of endpoints) {
        try {
          const listUrl = `https://generativelanguage.googleapis.com/${endpoint}/models?key=${apiKey}`;
          const response = await fetch(listUrl);
          const data = await response.json().catch(() => ({}));

          if (data?.models) {
            data.models.forEach((model) => {
              if (
                model.name &&
                model.supportedGenerationMethods?.includes("generateContent")
              ) {
                const modelName = model.name.replace("models/", "");
                availableModels.push({
                  model: modelName,
                  endpoint: endpoint,
                  displayName: model.displayName || modelName,
                });
              }
            });
          }
        } catch (err) {
          console.log(`⚠️  Không thể lấy models từ ${endpoint}:`, err.message);
        }
      }

      return availableModels;
    };

    // 🔸 Lấy danh sách models có sẵn (cache trong 5 phút)
    let modelConfigs = [];
    const cacheKey = "gemini_models_cache";
    const cacheTime = 5 * 60 * 1000; // 5 phút

    try {
      // Thử lấy từ cache hoặc gọi API
      if (!global[cacheKey] || Date.now() - global[cacheKey].timestamp > cacheTime) {
        console.log("🔍 Đang lấy danh sách models có sẵn từ API...");
        const availableModels = await getAvailableModels();
        
        if (availableModels.length > 0) {
          global[cacheKey] = {
            models: availableModels,
            timestamp: Date.now(),
          };
          console.log(`✅ Tìm thấy ${availableModels.length} model(s) có sẵn`);
          modelConfigs = availableModels;
        }
      } else {
        modelConfigs = global[cacheKey].models;
        console.log(`📋 Sử dụng danh sách models từ cache (${modelConfigs.length} models)`);
      }
    } catch (err) {
      console.log("⚠️  Lỗi khi lấy danh sách models:", err.message);
    }

    // 🔸 Fallback: Nếu không lấy được từ API, dùng danh sách mặc định
    if (modelConfigs.length === 0) {
      console.log("📋 Sử dụng danh sách models mặc định");
      modelConfigs = [
        { model: process.env.GOOGLE_MODEL, endpoint: "v1beta" }, // Model từ .env nếu có
        { model: "gemini-1.5-flash", endpoint: "v1beta" },
        { model: "gemini-1.5-flash", endpoint: "v1" },
        { model: "gemini-pro", endpoint: "v1beta" },
        { model: "gemini-pro", endpoint: "v1" },
        { model: "gemini-2.0-flash-exp", endpoint: "v1beta" },
        { model: "gemini-2.0-flash-001", endpoint: "v1beta" },
        { model: "gemini-1.5-flash-8b-exp-0827", endpoint: "v1beta" },
        { model: "gemini-1.5-flash-latest", endpoint: "v1" },
        { model: "gemini-1.5-flash-002", endpoint: "v1beta" },
        { model: "gemini-1.5-flash-002", endpoint: "v1" },
        { model: "gemini-1.5-pro", endpoint: "v1beta" },
        { model: "gemini-1.5-pro", endpoint: "v1" },
      ].filter((config) => config.model);
    }

    // 🔸 Ưu tiên model từ .env nếu có
    if (process.env.GOOGLE_MODEL) {
      const envModel = modelConfigs.find(
        (c) => c.model === process.env.GOOGLE_MODEL
      );
      if (envModel) {
        // Đưa model từ .env lên đầu danh sách
        modelConfigs = [
          envModel,
          ...modelConfigs.filter((c) => c.model !== process.env.GOOGLE_MODEL),
        ];
      } else {
        // Thêm model từ .env vào đầu nếu chưa có
        modelConfigs.unshift({
          model: process.env.GOOGLE_MODEL,
          endpoint: "v1beta",
        });
      }
    }

    let aiText = null;
    let lastError = null;
    const triedModels = [];

    // 🔸 Thử từng model cho đến khi thành công
    for (const config of modelConfigs) {
      const { model, endpoint } = config;
      const API_URL = `https://generativelanguage.googleapis.com/${endpoint}/models/${model}:generateContent?key=${apiKey}`;

      try {
        console.log(`🔄 Đang thử model: ${model} (endpoint: ${endpoint})`);

        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: fullPrompt }] }],
            generationConfig: { temperature: 0.8, maxOutputTokens: 8192 },
          }),
        });

        const data = await response.json().catch(() => ({}));

        // Kiểm tra lỗi từ API
        if (!response.ok) {
          const apiError = data?.error?.message || `HTTP ${response.status}`;
          const errorMsg = `${model}: ${apiError}`;
          triedModels.push(errorMsg);
          lastError = errorMsg;
          
          // Kiểm tra nếu là lỗi quota - có thể skip các model khác cùng loại
          if (apiError.includes("quota") || apiError.includes("Quota exceeded")) {
            console.log(`❌ ${errorMsg}`);
            console.log(`⚠️  Key này không có quota cho free tier. Cần bật billing trong Google Cloud Console.`);
          } else {
            console.log(`❌ ${errorMsg}`);
          }
          continue; // Thử model tiếp theo
        }

        // Kiểm tra có candidates không
        if (!data?.candidates?.length) {
          const errorMsg = `${model}: Không có candidates trong response`;
          triedModels.push(errorMsg);
          lastError = errorMsg;
          console.log(`❌ ${errorMsg}`);
          continue;
        }

        // ✅ Thành công!
        aiText =
          data.candidates[0].content?.parts?.[0]?.text?.trim() ||
          "❌ Không nhận được phản hồi từ AI.";
        aiText = aiText.split("💡 Gợi ý sản phẩm phù hợp")[0].trim();
        console.log(`✅ Thành công với model: ${model}`);
        break; // Dừng lại khi thành công
      } catch (err) {
        const errorMsg = `${model}: ${err.message}`;
        triedModels.push(errorMsg);
        lastError = errorMsg;
        console.error(`❌ Lỗi khi gọi ${model}:`, err.message);
        continue; // Thử model tiếp theo
      }
    }

    // Nếu không model nào thành công
    if (!aiText) {
      const errorDetails = triedModels.join(" | ");
      console.error(`❌ Tất cả models đều thất bại. Đã thử: ${errorDetails}`);
      
      // Kiểm tra xem có phải lỗi quota không
      const hasQuotaError = triedModels.some(msg => 
        msg.includes("quota") || msg.includes("Quota exceeded")
      );
      
      if (hasQuotaError) {
        throw new Error(
          `❌ API Key không có quota cho free tier. Vui lòng:\n` +
          `1. Bật billing trong Google Cloud Console\n` +
          `2. Hoặc tạo API key mới từ Google AI Studio (https://aistudio.google.com/app/apikey)\n` +
          `3. Kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit\n` +
          `Đã thử ${triedModels.length} model(s).`
        );
      }
      
      throw new Error(
        `Không thể kết nối với Gemini API. Đã thử ${triedModels.length} model(s).\n` +
        `Lỗi cuối: ${lastError || "Unknown error"}\n` +
        `Vui lòng kiểm tra API key và thử lại.`
      );
    }

    // =============================================
    // 🔎 TÌM SẢN PHẨM GỢI Ý
    // =============================================

    const normalizedPrompt = prompt
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const keywords = normalizedPrompt.split(/\s+/).filter((w) => w.length > 1);

    let suggestedProducts = [];

    try {
      const directQuery = {
        $or: [
          { name: { $regex: prompt, $options: "i" } },
          { productCode: { $regex: prompt, $options: "i" } },
          ...keywords.map((w) => ({ name: { $regex: w, $options: "i" } })),
        ],
      };

      suggestedProducts = await Product.find(directQuery)
        .select("name slug price image category productCode")
        .lean();
    } catch (err) {
      console.error("⚠️ Lỗi tìm sản phẩm theo prompt:", err);
    }

    // 🔸 Fallback nếu chưa đủ 3 sản phẩm
    if (suggestedProducts.length < 3) {
      let categoryFilter = {};

      if (categorySlug) categoryFilter = { category: categorySlug };
      else if (keywords.some((w) => ["tienloi", "hoatan", "goi", "nhanh"].includes(w)))
        categoryFilter = { category: "ca-phe-tien-loi" };
      else if (keywords.some((w) => ["truyenthong", "phin", "sua", "da"].includes(w)))
        categoryFilter = { category: "ca-phe-truyen-thong" };
      else if (keywords.some((w) => ["nguyenchat", "hat", "rangxay"].includes(w)))
        categoryFilter = { category: "ca-phe-nguyen-chat" };

      try {
        const fallbackProducts = await Product.find(categoryFilter)
          .select("name slug price image category productCode")
          .lean();
        suggestedProducts = uniqueProducts([...suggestedProducts, ...fallbackProducts]);
      } catch (err) {
        console.error("⚠️ Lỗi fallback sản phẩm:", err);
      }
    }

    // 🔹 Lọc sản phẩm gợi ý đã từng dùng (chỉ lấy 5 câu hỏi gần nhất để tránh lọc quá nhiều)
    let usedIds = [];
    try {
      const recentChats = await ChatHistory.find({ userId })
        .sort({ createdAt: -1 })
        .limit(5) // Chỉ lấy 5 câu hỏi gần nhất
        .select("suggestions")
        .lean();
      
      // Lấy tất cả ID sản phẩm từ 5 câu hỏi gần nhất
      const allUsedIds = new Set();
      recentChats.forEach((chat) => {
        if (chat.suggestions && Array.isArray(chat.suggestions)) {
          chat.suggestions.forEach((suggestion) => {
            if (suggestion.id) {
              allUsedIds.add(suggestion.id);
            }
          });
        }
      });
      usedIds = Array.from(allUsedIds);
    } catch (err) {
      console.error("⚠️ Lỗi lấy danh sách sản phẩm đã dùng:", err);
    }
    
    // Lọc sản phẩm đã từng gợi ý
    const filteredProducts = suggestedProducts.filter(
      (p) => !usedIds.includes(p._id?.toString?.())
    );

    // 🔹 Nếu sau khi lọc vẫn còn đủ sản phẩm (>= 3), dùng danh sách đã lọc
    // Nếu không đủ, dùng lại danh sách gốc để đảm bảo luôn có sản phẩm gợi ý
    if (filteredProducts.length >= 3) {
      suggestedProducts = filteredProducts;
    }
    // Nếu filteredProducts < 3, giữ nguyên suggestedProducts gốc để đảm bảo luôn có gợi ý

    // 🔹 Lấy ngẫu nhiên tối đa 3 sản phẩm
    suggestedProducts = shuffleArray(suggestedProducts).slice(0, 3);

    // 🔹 Chuẩn hóa dữ liệu trả về
    const mappedSuggestions = suggestedProducts.map((item, idx) => ({
      id: item._id?.toString() || `suggestion_${Date.now()}_${idx}`,
      name: item.name,
      slug: item.slug || "",
      price: item.price || 0,
      image: item.image || "",
      category: item.category || "khac",
      productCode: item.productCode || "",
      categorySlug:
        item.category === "ca-phe-nguyen-chat"
          ? "ca-phe-nguyen-chat"
          : item.category === "ca-phe-truyen-thong"
          ? "ca-phe-truyen-thong"
          : item.category === "ca-phe-tien-loi"
          ? "ca-phe-tien-loi"
          : "ca-phe-khac",
    }));

    // =============================================
    // 💾 Lưu lịch sử chat
    // =============================================
    const newChat = await ChatHistory.create({
      userId,
      question: prompt.trim(),
      answer: aiText,
      suggestions: mappedSuggestions,
    });

    // ✅ Trả về kết quả cho frontend
    return res.json({
      success: true,
      chat: newChat,
      suggestions: mappedSuggestions,
    });
  } catch (err) {
    console.error("❌ Lỗi xử lý AI:", err);
    return res.status(500).json({
      success: false,
      message: "❌ Đã xảy ra lỗi khi xử lý yêu cầu AI.",
      error: err.message,
    });
  }
};

// =============================================
// ✅ GET /api/ai/history
// =============================================
const getHistory = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId)
      return res
        .status(401)
        .json({ success: false, message: "⚠️ Người dùng chưa được xác thực." });

    const chats = await ChatHistory.find({ userId }).sort({ createdAt: -1 }).lean();

    return res.json({ success: true, history: chats });
  } catch (err) {
    console.error("❌ Lỗi lấy lịch sử:", err);
    return res.status(500).json({
      success: false,
      message: "❌ Lỗi khi lấy lịch sử chat.",
      error: err.message,
    });
  }
};

// =============================================
// ✅ DELETE /api/ai/history
// =============================================
const clearHistory = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId)
      return res
        .status(401)
        .json({ success: false, message: "⚠️ Người dùng chưa được xác thực." });

    await ChatHistory.deleteMany({ userId });

    return res.json({
      success: true,
      message: "✅ Đã xóa toàn bộ lịch sử chat.",
    });
  } catch (err) {
    console.error("❌ Lỗi xóa lịch sử:", err);
    return res.status(500).json({
      success: false,
      message: "❌ Lỗi server khi xóa lịch sử.",
      error: err.message,
    });
  }
};

module.exports = { makeCoffee, getHistory, clearHistory };
