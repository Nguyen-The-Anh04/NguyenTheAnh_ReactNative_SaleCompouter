const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path'); // ✅ THÊM: xử lý đường dẫn
const multer = require('multer'); // ✅ THÊM: multer để upload ảnh

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Cấu hình public ảnh trong thư mục /public
app.use(express.static('public'));

// ✅ THÊM: Cho phép truy cập ảnh trong thư mục /public/img
app.use('/img', express.static(path.join(__dirname, 'public', 'img')));

// ✅ THÊM: Cấu hình multer để lưu ảnh vào /public/img/Maytinh
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/img/Maytinh'); // Thư mục ảnh sản phẩm
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // Giữ nguyên tên ảnh
  },
});
const upload = multer({ storage });

// ✅ THÊM: Route upload ảnh (POST /api/upload)
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      console.log("❌ Không có file upload");
      return res.status(400).json({ message: 'Không có file được upload' });
    }

    console.log("✅ Đã nhận file:", req.file);

    res.json({
      message: '✅ Upload thành công',
      filename: req.file.originalname,
      path: `/img/Maytinh/${req.file.originalname}`,
    });
  } catch (err) {
    console.error("🔥 Lỗi khi upload:", err);
    res.status(500).json({ message: 'Lỗi server khi upload ảnh' });
  }
});


// Test route
app.get('/', (req, res) => {
  res.send('🎉 API Node.js + MySQL đang chạy!');
});

// Routes gốc giữ nguyên
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const taiKhoanRoutes = require('./routes/taiKhoanRoutes');
app.use('/api/taikhoan', taiKhoanRoutes);

const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const customerRoutes = require('./routes/customerRoutes');

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/customers', customerRoutes);

// API routes
const orderRoutes = require('./routes/hoaDonRoutes');
app.use('/api/orders', orderRoutes);

const chiTietHoaDonRoutes = require('./routes/chiTietHoaDonRoutes');
app.use('/api/chitiethoadon', chiTietHoaDonRoutes);

const checkoutRoute = require('./routes/checkoutRoute');
app.use('/api/checkout', checkoutRoute);

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const danhGiaRoutes = require('./routes/danhGiaRoutes');
app.use('/api/danhgia', danhGiaRoutes);

const thongKeRoutes = require("./routes/thongKeRoutes");
app.use("/api/thongke", thongKeRoutes);

const phanHoiRoutes = require('./routes/phanHoiRoutes');
app.use('/api/phanhoi', phanHoiRoutes);

const notificationRoute = require('./routes/notificationRoute');

app.use(express.json());
app.use('/api/notifications', notificationRoute);

const hoaDonRoutes = require('./routes/hoaDonRoutes');
app.use('/api/hoadon', hoaDonRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});
