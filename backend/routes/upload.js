// // server/index.js
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const path = require('path');
// require('dotenv').config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Cấu hình folder public
// app.use(express.static(path.join(__dirname, 'public')));

// // ✅ Cấu hình multer để lưu ảnh
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'public/img/Maytinh'); // thư mục lưu ảnh
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + '-' + file.originalname); // tên ảnh không trùng
//   },
// });
// const upload = multer({ storage: storage });

// // ✅ ROUTE UPLOAD
// app.post('/upload', upload.single('image'), (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ error: 'No file uploaded' });
//   }

//   const imagePath = `img/Maytinh/${req.file.filename}`;
//   res.json({ path: imagePath });
// });

// // ✅ Khởi động server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Server is running at http://localhost:${PORT}`);
// });


// upload.js
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/img/Maytinh'); // Thư mục lưu ảnh
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Tên file tránh trùng
  },
});

const upload = multer({ storage });

module.exports = upload;
