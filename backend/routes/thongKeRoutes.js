// routes/thongKeRoutes.js
const express = require("express");
const router = express.Router();
const thongKeController = require("../controllers/thongKeController");

router.get("/sanpham-banchay", thongKeController.getSanPhamBanChay);
router.get("/doanhthu-thang", thongKeController.getDoanhThuTheoThang);

module.exports = router;
