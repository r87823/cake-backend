const express = require("express");
const router = express.Router();
const controller = require("../controllers/customer.controller");

// إنشاء عميل
router.post("/", controller.createCustomer);

// 🔥 هذا السطر الناقص (المهم)
router.get("/search", controller.searchCustomers);

module.exports = router;