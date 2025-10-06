const express = require('express');
const router = express.Router();
const chiTietController = require('../controllers/chiTietHoaDonController');

router.get('/:maHoaDon', chiTietController.getChiTietByHoaDon);
router.post('/', chiTietController.createChiTiet);
router.delete('/:id', chiTietController.deleteChiTiet);
router.get('/', chiTietController.getAllChiTiet);

module.exports = router;
