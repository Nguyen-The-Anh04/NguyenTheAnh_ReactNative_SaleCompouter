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

// 🟢 Đổi mật khẩu riêng
// 👉 PUT /api/taikhoan/change-password/:id
router.put('/change-password/:id', controller.changePassword);

module.exports = router;
