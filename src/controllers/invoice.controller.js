const axios = require("axios");
const { ERP_URL, headers } = require("../config/erp.config");

exports.getOutstandingInvoices = async (req, res) => {
  try {
    const customer = req.query.customer;

    const response = await axios.get(
      `${ERP_URL}/api/resource/Sales Invoice?fields=["name","grand_total","outstanding_amount"]&filters=[["customer","=","${customer}"],["outstanding_amount",">",0]]`,
      { headers }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json(error.response?.data || error.message);
  }
};