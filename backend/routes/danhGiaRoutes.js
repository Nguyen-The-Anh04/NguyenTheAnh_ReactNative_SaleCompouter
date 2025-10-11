// const express = require('express');
// const router = express.Router();
// const danhGiaController = require('../controllers/danhGiaController');

// router.get('/', danhGiaController.getAllReviews);
// router.get('/:id', danhGiaController.getReviewById);
// router.post('/', danhGiaController.createReview);
// router.put('/:id', danhGiaController.updateReview);
// router.delete('/:id', danhGiaController.deleteReview);

// module.exports = router;
const express = require("express");
const router = express.Router();
const danhGiaController = require("../controllers/danhGiaController");

// Lấy tất cả đánh giá
router.get("/", danhGiaController.getAllReviews);
router.get("/user/:userId/danhgia", danhGiaController.getUserDanhGia);

// Lấy đánh giá theo ID
router.get("/:id", danhGiaController.getReviewById);

// Lấy danh sách đánh giá của user (kèm phản hồi admin)
router.get("/user/:userId", danhGiaController.getReviewsByUser);

// Thêm đánh giá
router.post("/", danhGiaController.createReview);

// Cập nhật đánh giá
router.put("/:id", danhGiaController.updateReview);

// Xóa đánh giá
router.delete("/:id", danhGiaController.deleteReview);

module.exports = router;
