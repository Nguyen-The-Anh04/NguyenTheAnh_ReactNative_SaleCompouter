// routes/thongKeRoutes.js
const express = require("express");
const router = express.Router();
const thongKeController = require("../controllers/thongKeController");

router.get("/sanpham-banchay", thongKeController.getSanPhamBanChay);
router.get("/doanhthu-thang", thongKeController.getDoanhThuTheoThang);
// Doanh thu theo ngày
router.get("/doanhthu-ngay", thongKeController.getDoanhThuTheoNgay); // ✅ route doanh thu theo ngày
module.exports = router;
