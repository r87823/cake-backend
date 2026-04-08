const axios = require("axios");
const { ERP_URL, headers } = require("../config/erp.config");

exports.createPayment = async (req, res) => {
  try {
    const { customer, amount, invoice } = req.body;

    let paymentData = {
      payment_type: "Receive",
      party_type: "Customer",
      party: customer,

      paid_from: "1310 - مدينون - T",
      paid_to: "1110 - نقد - T",

      paid_amount: amount,
      received_amount: amount,

      reference_no: "APP",
      reference_date: new Date().toISOString().split("T")[0],
    };

    // 🟢 إذا مربوط بفاتورة
    if (invoice) {
      paymentData.references = [
        {
          reference_doctype: "Sales Invoice",
          reference_name: invoice,
          allocated_amount: amount,
        },
      ];
    }

    const response = await axios.post(
      `${ERP_URL}/api/resource/Payment Entry`,
      paymentData,
      { headers }
    );

    res.json(response.data);

  } catch (error) {
    res.status(500).json(error.response?.data || error.message);
  }
};