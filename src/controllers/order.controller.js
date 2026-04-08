const {
  createCustomer,
  createOrder,
} = require("../services/erp.service");

exports.createOrder = async (req, res) => {
  try {
    const { name, phone, cake, notes } = req.body;

    // 1. إنشاء العميل
    await createCustomer(name, phone);

    // 2. إنشاء الطلب
    const orderResponse = await createOrder({
      name,
      cake,
      notes,
    });

    res.json(orderResponse.data);
  } catch (err) {
    res.status(500).json(err.response?.data || err.message);
  }
};