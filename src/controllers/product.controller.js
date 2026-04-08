const axios = require("axios");
const { ERP_URL, headers } = require("../config/erp.config");

// 🧁 جلب المنتجات مع السعر الحقيقي
exports.getProducts = async (req, res) => {
  try {
    // 1. جلب المنتجات
    const itemsRes = await axios.get(
      `${ERP_URL}/api/resource/Item?fields=["item_code","item_name"]`,
      { headers }
    );

    const items = itemsRes.data.data;

    // 2. جلب الأسعار
    const pricesRes = await axios.get(
      `${ERP_URL}/api/resource/Item Price?fields=["item_code","price_list_rate"]`,
      { headers }
    );

    const prices = pricesRes.data.data;

    // 3. دمج البيانات
    const products = items.map(item => {
      const priceObj = prices.find(p => p.item_code === item.item_code);

      return {
        item_code: item.item_code,
        item_name: item.item_name,
        price: priceObj ? priceObj.price_list_rate : 0
      };
    });

    res.json({ data: products });

  } catch (error) {
    console.error("❌ Products Error:", error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
};