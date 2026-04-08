// 1. استدعاء الحزم (يفترض أن تكون موجودة في أعلى الملف)
const express = require("express");
const cors = require("cors");
const app = express();

// 2. استدعاء المسارات (يجب أن تكون كلها مجمعة مع بعض)
const orderRoutes = require("./routes/order.routes");
const customerRoutes = require("./routes/customer.routes");
const productRoutes = require("./routes/product.routes"); // تم نقله للأعلى

// 3. إعداد الـ Middlewares
app.use(cors());
app.use(express.json());

// 4. تسجيل المسارات (Routes)
app.use("/api/orders", orderRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes); // تم تسجيله قبل تشغيل السيرفر

// 5. مسار اختبار الرئيسي
app.get("/", (req, res) => {
  res.send("🚀 Cake Backend Running");
});

const invoiceRoutes = require("./routes/invoice.routes");
const paymentRoutes = require("./routes/payment.routes");

app.use("/api/invoices", invoiceRoutes);
app.use("/api/payments", paymentRoutes);

// 6. تشغيل السيرفر (يجب أن يكون في نهاية الملف دائماً)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});