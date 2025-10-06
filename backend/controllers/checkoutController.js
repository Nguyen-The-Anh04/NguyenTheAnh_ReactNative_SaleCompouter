// const db = require('../models/db');

// // Xử lý đặt hàng
// exports.handleCheckout = (req, res) => {
//   const {
//     name,
//     phone,
//     address,
//     gioiTinh = 1,       // mặc định là Nam
//     cart = [],          // danh sách sản phẩm
//     total = 0,
//   } = req.body;

//   const ngayTao = new Date();
//   const ngayDuyet = null;
//   const trangThai = 0; // 0: chưa duyệt

//   if (!name || !phone || !address || cart.length === 0) {
//     return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
//   }

//   // 1. Thêm hóa đơn
//   const insertHoaDonQuery = `
//     INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     insertHoaDonQuery,
//     [total, ngayTao, ngayDuyet, name, gioiTinh, address, phone, trangThai],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: 'Lỗi tạo hóa đơn', details: err });

//       const maHoaDon = result.insertId;

//       // 2. Tạo danh sách chi tiết hóa đơn từ giỏ hàng
//       const insertChiTietQuery = `
//         INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia)
//         VALUES ?
//       `;

//       const chiTietData = cart.map(item => [
//         maHoaDon,
//         item.id,
//         item.quantity,
//         item.price * item.quantity,
//       ]);

//       db.query(insertChiTietQuery, [chiTietData], (err2) => {
//         if (err2) {
//           console.error(err2);
//           return res.status(500).json({ error: 'Lỗi khi thêm chi tiết hóa đơn', details: err2 });
//         }

//         res.status(201).json({
//           message: 'Đặt hàng thành công!',
//           maHoaDon,
//         });
//       });
//     }
//   );
// };


// const db = require('../models/db');

// const formatDate = (date) => {
//   return date.toISOString().slice(0, 19).replace('T', ' ');
// };

// exports.handleCheckout = (req, res) => {
//   const {
//     name,
//     phone,
//     address,
//     gioiTinh = 1,
//     cart = [],
//     total = 0,
//   } = req.body;

//   const ngayTao = formatDate(new Date());
//   const ngayDuyet = null;
//   const trangThai = 0;

//   if (!name || !phone || !address || cart.length === 0) {
//     return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
//   }

//   const insertHoaDonQuery = `
//     INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     insertHoaDonQuery,
//     [total, ngayTao, ngayDuyet, name, gioiTinh, address, phone, trangThai],
//     (err, result) => {
//       if (err) {
//         console.error("❌ Lỗi khi thêm hóa đơn:", err.sqlMessage || err);
//         return res.status(500).json({ error: 'Lỗi tạo hóa đơn', details: err });
//       }

//       const maHoaDon = result.insertId;

//       const insertChiTietQuery = `
//         INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia)
//         VALUES ?
//       `;

//       const chiTietData = cart.map(item => [
//         maHoaDon,
//         item.id,
//         item.quantity,
//         item.price * item.quantity,
//       ]);

//       db.query(insertChiTietQuery, [chiTietData], (err2) => {
//         if (err2) {
//           console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", err2.sqlMessage || err2);
//           return res.status(500).json({ error: 'Lỗi khi thêm chi tiết hóa đơn', details: err2 });
//         }

//         res.status(201).json({
//           message: '✅ Đặt hàng thành công!',
//           maHoaDon,
//         });
//       });
//     }
//   );
// };


// const db = require('../models/db');

// const formatDate = (date) => {
//   return date.toISOString().slice(0, 19).replace('T', ' ');
// };

// exports.handleCheckout = (req, res) => {
//   const {
//     name,
//     phone,
//     address,
//     gioiTinh = 1,
//     cart = [],
//     total = 0,
//     paymentMethod = 'cod', // nhận thêm
//   } = req.body;

//   const hinhThucThanhToan = paymentMethod;
//   const daThanhToan = paymentMethod === 'cod' ? 0 : 1;

//   const ngayTao = formatDate(new Date());
//   const ngayDuyet = null;
//   const trangThai = 0; // 0: chưa duyệt

//   if (!name || !phone || !address || cart.length === 0) {
//     return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
//   }

//   const insertHoaDonQuery = `
//     INSERT INTO tbl_HoaDon 
//     (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, HinhThucThanhToan, DaThanhToan)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     insertHoaDonQuery,
//     [
//       total,
//       ngayTao,
//       ngayDuyet,
//       name,
//       gioiTinh,
//       address,
//       phone,
//       trangThai,
//       hinhThucThanhToan,
//       daThanhToan,
//     ],
//     (err, result) => {
//       if (err) {
//         console.error("❌ Lỗi khi thêm hóa đơn:", err.sqlMessage || err);
//         return res.status(500).json({ error: 'Lỗi tạo hóa đơn', details: err });
//       }

//       const maHoaDon = result.insertId;

//       const insertChiTietQuery = `
//         INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia)
//         VALUES ?
//       `;

//       const chiTietData = cart.map(item => [
//         maHoaDon,
//         item.id,
//         item.quantity,
//         item.price * item.quantity,
//       ]);

//       db.query(insertChiTietQuery, [chiTietData], (err2) => {
//         if (err2) {
//           console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", err2.sqlMessage || err2);
//           return res.status(500).json({ error: 'Lỗi khi thêm chi tiết hóa đơn', details: err2 });
//         }

//         res.status(201).json({
//           message: '✅ Đặt hàng thành công!',
//           maHoaDon,
//         });
//       });
//     }
//   );
// };


const db = require('../models/db');

const formatDate = (date) => {
  return date.toISOString().slice(0, 19).replace('T', ' ');
};

exports.handleCheckout = (req, res) => {
  const {
    name,
    phone,
    address,
    gioiTinh = 1,
    cart = [],
    total = 0,
    hinhThucThanhToan = 'cod',
    daThanhToan = hinhThucThanhToan === 'momo' ? 1 : 0,
    userId = null,
  } = req.body;

  const ngayTao = formatDate(new Date());
  const ngayDuyet = null;
  const trangThai = 0; // 0: chưa duyệt

  if (!name || !phone || !address || cart.length === 0) {
    return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
  }

  const insertHoaDonQuery = `
    INSERT INTO tbl_HoaDon 
    (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, HinhThucThanhToan, DaThanhToan, UserId)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const hoaDonValues = [
    total,
    ngayTao,
    ngayDuyet,
    name,
    gioiTinh,
    address,
    phone,
    trangThai,
    hinhThucThanhToan,
    daThanhToan,
    userId, // ← ✅ Sẽ là số hoặc null
  ];

  db.query(insertHoaDonQuery, hoaDonValues, (err, result) => {
    if (err) {
      console.error("❌ Lỗi khi thêm hóa đơn:", err.sqlMessage || err);
      return res.status(500).json({ error: 'Lỗi tạo hóa đơn', details: err });
    }

    const maHoaDon = result.insertId;

    const insertChiTietQuery = `
      INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia)
      VALUES ?
    `;

    const chiTietData = cart.map(item => [
      maHoaDon,
      item.id,
      item.quantity,
      item.price * item.quantity,
    ]);

    db.query(insertChiTietQuery, [chiTietData], (err2) => {
      if (err2) {
        console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", err2.sqlMessage || err2);
        return res.status(500).json({ error: 'Lỗi khi thêm chi tiết hóa đơn', details: err2 });
      }

      res.status(201).json({
        message: '✅ Đặt hàng thành công!',
        maHoaDon,
      });
    });
  });
};
