const express = require('express');
const router = express.Router();
const danhGiaController = require('../controllers/danhGiaController');

router.get('/', danhGiaController.getAllReviews);
router.get('/:id', danhGiaController.getReviewById);
router.post('/', danhGiaController.createReview);
router.put('/:id', danhGiaController.updateReview);
router.delete('/:id', danhGiaController.deleteReview);

module.exports = router;
