require("dotenv").config();

const ERP_URL = process.env.ERP_URL;
const auth = Buffer.from(
  `${process.env.API_KEY}:${process.env.API_SECRET}`
).toString("base64");

const headers = {
  Authorization: `Basic ${auth}`,
  "Content-Type": "application/json",
};

module.exports = { ERP_URL, headers };