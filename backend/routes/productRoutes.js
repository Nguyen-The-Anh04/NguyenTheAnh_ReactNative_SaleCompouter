const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

const multer = require('multer');
const path = require('path');
const upload = require('./upload'); // nếu file upload.js cùng cấp với routes/

// 📂 Cấu hình nơi lưu ảnh
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/img/Maytinh');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // hoặc: `${Date.now()}-${file.originalname}`
  },
});

//const upload = multer({ storage });

// =================== Routes ===================

router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProductById);
router.post('/', upload.single('HinhAnh'), productController.createProduct);

// ✅ Cập nhật sản phẩm có upload ảnh
router.put('/:id', upload.single('HinhAnh'), productController.updateProduct);

router.delete('/:id', productController.deleteProduct);

module.exports = router;
