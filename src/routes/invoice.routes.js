const express = require("express");
const router = express.Router(); // ← هذا السطر هو الذي كان مفقوداً أو معلقاً

const controller = require("../controllers/invoice.controller");

router.get("/", controller.getOutstandingInvoices);

module.exports = router;