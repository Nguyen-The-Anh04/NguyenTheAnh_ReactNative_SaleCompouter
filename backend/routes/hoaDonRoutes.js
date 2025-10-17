// const express = require('express');
// const router = express.Router();
// const hoaDonController = require('../controllers/hoaDonController');

// // Lấy danh sách hóa đơn
// router.get('/', hoaDonController.getAllHoaDon);
// router.get('/:id', hoaDonController.getHoaDonById);
// router.get('/user/:userId', hoaDonController.getHoaDonByUser);
// router.get('/:id/details', hoaDonController.getOrderDetails);

// // Tạo mới đơn hàng
// router.post('/', hoaDonController.createHoaDon);

// // Cập nhật đơn hàng
// router.put('/:id', hoaDonController.updateHoaDon);
// router.put('/:id/status', hoaDonController.updateTrangThai);
// router.put('/:id/payment', hoaDonController.updatePayment);

// // Xoá đơn hàng
// router.delete('/:id', hoaDonController.deleteHoaDon);

// //
// router.get('/kiemtra-damua', hoaDonController.checkUserHasPurchased);

// module.exports = router;

// routes/orders.js

const express = require('express');
const router = express.Router();
const hoaDonController = require('../controllers/hoaDonController');

// Check mua hàng
router.get('/kiemtra-damua', hoaDonController.checkUserHasPurchased);

// Lấy sản phẩm đã mua của user
router.get('/user/:userId/products', hoaDonController.getPurchasedProducts);

// Lấy sản phẩm theo đơn hàng (MaHoaDon)
router.get('/order/:id/products', hoaDonController.getProductsByOrder);

// Chi tiết hóa đơn
router.get('/:id/details', hoaDonController.getOrderDetails);
router.put('/:id/status', hoaDonController.updateTrangThai);
router.put('/:id/payment', hoaDonController.updatePayment);
router.post("/:id/huy", hoaDonController.cancelHoaDon); // ✅ thêm dòng này

// CRUD hóa đơn
router.get('/', hoaDonController.getAllHoaDon);
router.get('/user/:userId', hoaDonController.getHoaDonByUser);
router.get('/:id', hoaDonController.getHoaDonById);
router.post('/', hoaDonController.createHoaDon);
router.put('/:id', hoaDonController.updateHoaDon);
router.delete('/:id', hoaDonController.deleteHoaDon);

module.exports = router;
