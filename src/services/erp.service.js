const axios = require("axios");
require("dotenv").config();

const ERP_URL = process.env.ERP_URL;

const headers = {
  Authorization: `token ${process.env.API_KEY}:${process.env.API_SECRET}`,
  "Content-Type": "application/json",
};

// 🧠 إنشاء عميل
const createCustomer = async (name, phone) => {
  try {
    const response = await axios.post(
      `${ERP_URL}/api/resource/Customer`,
      {
        customer_name: name,
        mobile_no: phone,
      },
      { headers }
    );

    console.log("✅ Customer Created:", response.data);
    return response.data;

  } catch (error) {
    console.error("❌ Customer Error:", error.response?.data || error.message);
    throw error;
  }
};

// 🧾 إنشاء طلب
const createOrder = async (order) => {
  try {
    const today = new Date();
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() + 2);

    const response = await axios.post(
      `${ERP_URL}/api/resource/Sales Order`,
      {
        customer: order.name,
        transaction_date: today.toISOString().split("T")[0],
        delivery_date: deliveryDate.toISOString().split("T")[0],

        items: [
          {
            // ✅ الحل هنا
            item_code: order.cake,

            qty: 1,
            rate: 100,
            delivery_date: deliveryDate.toISOString().split("T")[0],


            // ✅ الحل هنا
            warehouse: "مخازن - T"

          },
        ],

        custom_notes: order.notes,
      },
      { headers }
    );

    console.log("✅ Order Created:", response.data);
    return response.data;

  } catch (error) {
    console.error("❌ Order Error:", error.response?.data || error.message);
    throw error;
  }
};

module.exports = {
  createCustomer,
  createOrder,
};