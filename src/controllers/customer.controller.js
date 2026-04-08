const axios = require("axios");
const { ERP_URL, headers } = require("../config/erp.config");

// ✅ إنشاء عميل
exports.createCustomer = async (req, res) => {
  try {
    const { name, phone } = req.body;

    const response = await axios.post(
      `${ERP_URL}/api/resource/Customer`,
      {
        customer_name: name,
        mobile_no: phone,
      },
      { headers }
    );

    res.json(response.data);

  } catch (error) {
    res.status(500).json(error.response?.data || error.message);
  }
};

// ✅ البحث
exports.searchCustomers = async (req, res) => {
  try {
    const query = req.query.q || "";

    const response = await axios.get(
      `${ERP_URL}/api/resource/Customer?fields=["name","customer_name","mobile_no"]`,
      { headers }
    );

    const customers = response.data.data;

    const filtered = customers.filter(c =>
      c.customer_name?.includes(query) ||
      c.mobile_no?.includes(query)
    );

    res.json({ data: filtered });

  } catch (error) {
    console.error("❌ Search Error:", error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
};