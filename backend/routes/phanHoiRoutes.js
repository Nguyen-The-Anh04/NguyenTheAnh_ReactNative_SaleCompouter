const express = require("express");
const router = express.Router();
const phanHoiController = require("../controllers/phanHoiController");

// Lấy tất cả phản hồi
router.get("/", phanHoiController.getAllReplies);

// Lấy phản hồi theo DanhGiaID
router.get("/:danhGiaId", phanHoiController.getRepliesByReview);

// Admin thêm phản hồi
router.post("/", phanHoiController.createReply);

// Cập nhật phản hồi
router.put("/:id", phanHoiController.updateReply);

// Xóa phản hồi
router.delete("/:id", phanHoiController.deleteReply);

module.exports = router;
