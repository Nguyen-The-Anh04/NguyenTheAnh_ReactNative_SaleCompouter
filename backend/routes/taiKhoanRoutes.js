// const express = require('express');
// const router = express.Router();
// const controller = require('../controllers/taiKhoanController');

// /**
//  * =========================================
//  * 🧠 AUTHENTICATION (Đăng nhập / Đăng ký)
//  * =========================================
//  */

// // 🟢 Đăng nhập tài khoản
// // 👉 GET /api/taikhoan/login?TenTaiKhoan=...&Matkhau=...
// router.get('/login', controller.login);

// // 🟢 Đăng ký tài khoản mới
// // 👉 POST /api/taikhoan/register
// router.post('/register', controller.register);

// /**
//  * =========================================
//  * 👤 ACCOUNT MANAGEMENT (CRUD tài khoản)
//  * =========================================
//  */

// // 🟢 Lấy danh sách tất cả tài khoản
// // 👉 GET /api/taikhoan
// router.get('/', controller.getAll);

// // 🟢 Lấy thông tin tài khoản theo ID
// // 👉 GET /api/taikhoan/:id
// router.get('/:id', controller.getById);

// // 🟢 Cập nhật thông tin tài khoản
// // 👉 PUT /api/taikhoan/:id
// router.put('/:id', controller.update);

// // 🟢 Xoá tài khoản
// // 👉 DELETE /api/taikhoan/:id
// router.delete('/:id', controller.remove);

// /**
//  * =========================================
//  * 🔒 PASSWORD MANAGEMENT
//  * =========================================
//  */

// /**
//  * =========================================
//  * 💰 POINT MANAGEMENT (Quản lý xu)
//  * =========================================
//  */

// // 🟢 Xem số xu của tài khoản
// // 👉 GET /api/taikhoan/:id/xu
// router.get('/:id/xu', controller.getPoints);

// // 🟢 Cộng xu sau khi mua hàng
// // 👉 POST /api/taikhoan/:id/xu/add
// router.post('/:id/xu/add', controller.addPoints);

// // 🟢 Sử dụng xu để giảm giá
// // 👉 POST /api/taikhoan/:id/xu/use
// router.post('/:id/xu/use', controller.usePoints);


// // 🟢 Đổi mật khẩu riêng
// // 👉 PUT /api/taikhoan/change-password/:id
// router.put('/change-password/:id', controller.changePassword);

// module.exports = router;


const express = require('express');
const router = express.Router();
const controller = require('../controllers/taiKhoanController');

/**
 * =========================================
 * 🧠 AUTHENTICATION (Đăng nhập / Đăng ký)
 * =========================================
 */

// 🟢 Đăng nhập tài khoản
// 👉 GET /api/taikhoan/login?TenTaiKhoan=...&Matkhau=...
router.get('/login', controller.login);

// 🟢 Đăng ký tài khoản mới
// 👉 POST /api/taikhoan/register
router.post('/register', controller.register);

/**
 * =========================================
 * 👤 ACCOUNT MANAGEMENT (CRUD tài khoản)
 * =========================================
 */

// 🟢 Lấy danh sách tất cả tài khoản
// 👉 GET /api/taikhoan
router.get('/', controller.getAll);

// 🟢 Lấy thông tin tài khoản theo ID
// 👉 GET /api/taikhoan/:id
router.get('/:id', controller.getById);

// 🟢 Cập nhật thông tin tài khoản
// 👉 PUT /api/taikhoan/:id
router.put('/:id', controller.update);

// 🟢 Xoá tài khoản
// 👉 DELETE /api/taikhoan/:id
router.delete('/:id', controller.remove);

/**
 * =========================================
 * 🔒 PASSWORD MANAGEMENT
 * =========================================
 */

// 🟢 Đổi mật khẩu
// 👉 PUT /api/taikhoan/change-password/:id
router.put('/change-password/:id', controller.changePassword);

/**
 * =========================================
 * 💰 POINT & ORDER MANAGEMENT (Xu + Huỷ đơn + COD)
 * =========================================
 */

// 🟢 Xem số xu của tài khoản
// 👉 GET /api/taikhoan/:id/xu
router.get('/:id/xu', controller.getPoints);

// 🟢 Cộng xu sau khi mua hàng
// 👉 POST /api/taikhoan/:id/xu/add
router.post('/:id/xu/add', controller.addPoints);

// 🟢 Sử dụng xu để giảm giá
// 👉 POST /api/taikhoan/:id/xu/use
router.post('/:id/xu/use', controller.usePoints);

// 🟠 Tăng số lần huỷ đơn + khoá COD nếu quá 3 lần
// 👉 POST /api/taikhoan/:id/huydon
router.post('/:id/huydon', controller.huyDon);

// 🟢 Kiểm tra và tự mở khoá COD sau 90 ngày
// 👉 GET /api/taikhoan/:id/check-cod
router.get('/:id/check-cod', controller.checkAndUnlockCOD);

module.exports = router;
