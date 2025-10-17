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
//     hinhThucThanhToan = 'cod',
//     daThanhToan = hinhThucThanhToan === 'momo' ? 1 : 0,
//     userId = null,
//   } = req.body;

//   const ngayTao = formatDate(new Date());
//   const ngayDuyet = null;
//   const trangThai = 0; // 0: chưa duyệt

//   if (!name || !phone || !address || cart.length === 0) {
//     return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
//   }

//   const insertHoaDonQuery = `
//     INSERT INTO tbl_HoaDon 
//     (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, HinhThucThanhToan, DaThanhToan, UserId)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   const hoaDonValues = [
//     total,
//     ngayTao,
//     ngayDuyet,
//     name,
//     gioiTinh,
//     address,
//     phone,
//     trangThai,
//     hinhThucThanhToan,
//     daThanhToan,
//     userId, // ← ✅ Sẽ là số hoặc null
//   ];

//   db.query(insertHoaDonQuery, hoaDonValues, (err, result) => {
//     if (err) {
//       console.error("❌ Lỗi khi thêm hóa đơn:", err.sqlMessage || err);
//       return res.status(500).json({ error: 'Lỗi tạo hóa đơn', details: err });
//     }

//     const maHoaDon = result.insertId;

//     const insertChiTietQuery = `
//       INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia)
//       VALUES ?
//     `;

//     const chiTietData = cart.map(item => [
//       maHoaDon,
//       item.id,
//       item.quantity,
//       item.price * item.quantity,
//     ]);

//     db.query(insertChiTietQuery, [chiTietData], (err2) => {
//       if (err2) {
//         console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", err2.sqlMessage || err2);
//         return res.status(500).json({ error: 'Lỗi khi thêm chi tiết hóa đơn', details: err2 });
//       }

//       res.status(201).json({
//         message: '✅ Đặt hàng thành công!',
//         maHoaDon,
//       });
//     });
//   });
// };



//bản cộng xu

const db = require('../models/db');

// Hàm format ngày chuẩn MySQL
const formatDate = (date) => {
  return date.toISOString().slice(0, 19).replace('T', ' ');
};

// 🎯 Xử lý đặt hàng
// exports.handleCheckout = async (req, res) => {
//   const {
//     name,
//     phone,
//     address,
//     gioiTinh = 1,
//     cart = [],
//     total = 0,
//     hinhThucThanhToan = 'cod',
//     daThanhToan = hinhThucThanhToan === 'momo' ? 1 : 0,
//     userId = null,
//   } = req.body;

//   const ngayTao = formatDate(new Date());
//   const ngayDuyet = null;
//   const trangThai = 0;

//   if (!name || !phone || !address || cart.length === 0) {
//     return res
//       .status(400)
//       .json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
//   }

//   const connection = db;

//   try {
//     // 1️⃣ Thêm hóa đơn
//     const [hoaDonResult] = await connection
//       .promise()
//       .query(
//         `INSERT INTO tbl_HoaDon 
//         (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, HinhThucThanhToan, DaThanhToan, UserId)
//         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//         [
//           total,
//           ngayTao,
//           ngayDuyet,
//           name,
//           gioiTinh,
//           address,
//           phone,
//           trangThai,
//           hinhThucThanhToan,
//           daThanhToan,
//           userId,
//         ]
//       );

//     const maHoaDon = hoaDonResult.insertId;

//     // 2️⃣ Thêm chi tiết hóa đơn
//     const chiTietData = cart.map((item) => [
//       maHoaDon,
//       item.id,
//       item.quantity,
//       item.price * item.quantity,
//     ]);

//     await connection
//       .promise()
//       .query(
//         `INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES ?`,
//         [chiTietData]
//       );

//     // 3️⃣ Cập nhật tồn kho & đã bán
//     for (const item of cart) {
//       await connection
//         .promise()
//         .query(
//           `UPDATE tbl_SanPham 
//            SET SoLuong = SoLuong - ?, DaBan = DaBan + ?
//            WHERE MaSanPham = ?`,
//           [item.quantity, item.quantity, item.id]
//         );
//     }

//     // 4️⃣ Nếu có userId → cộng xu cho tài khoản
//     if (userId) {
//       const diemCong = Math.floor(total / 100000); // ví dụ: 1 xu / 100.000 VNĐ
//       if (diemCong > 0) {
//         await connection
//           .promise()
//           .query(
//             `UPDATE tbl_TaiKhoan 
//              SET TichXu = COALESCE(TichXu, 0) + ? 
//              WHERE MaTaiKhoan = ?`,
//             [diemCong, userId]
//           );
//         console.log(`🎁 Cộng ${diemCong} xu cho tài khoản ${userId}`);
//       }
//     }

//     // ✅ Trả kết quả về FE
//     res.status(201).json({
//       message: '✅ Đặt hàng thành công!',
//       maHoaDon,
//     });
//   } catch (error) {
//     console.error('❌ Lỗi xử lý đặt hàng:', error.sqlMessage || error);
//     res
//       .status(500)
//       .json({ error: 'Lỗi khi xử lý đặt hàng', details: error.message });
//   }
// };

// 🎯 Xử lý đặt hàng
exports.handleCheckout = async (req, res) => {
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
    usedXu = 0, // 🟢 số xu người dùng sử dụng
  } = req.body;

  const ngayTao = formatDate(new Date());
  const ngayDuyet = null;
  const trangThai = 0;

  if (!name || !phone || !address || cart.length === 0) {
    return res.status(400).json({ error: 'Thiếu thông tin đặt hàng hoặc giỏ hàng trống!' });
  }

  const connection = db;

  try {
    // Nếu có user → kiểm tra xu hiện có
    let finalTotal = total;
    if (userId && usedXu > 0) {
      const [rows] = await connection.promise().query(
        `SELECT TichXu FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?`, [userId]
      );
      const currentXu = rows[0]?.TichXu || 0;

      if (currentXu < usedXu) {
        return res.status(400).json({ error: 'Không đủ xu để sử dụng!' });
      }

      // Trừ xu và giảm giá trị đơn
      await connection.promise().query(
        `UPDATE tbl_TaiKhoan SET TichXu = TichXu - ? WHERE MaTaiKhoan = ?`,
        [usedXu, userId]
      );
      finalTotal = Math.max(total - usedXu * 1000, 0); // 1 xu = 1000đ
    }

    // 1️⃣ Thêm hóa đơn
    const [hoaDonResult] = await connection.promise().query(
      `INSERT INTO tbl_HoaDon 
       (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, HinhThucThanhToan, DaThanhToan, UserId)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [finalTotal, ngayTao, ngayDuyet, name, gioiTinh, address, phone, trangThai, hinhThucThanhToan, daThanhToan, userId]
    );

    const maHoaDon = hoaDonResult.insertId;

    // 2️⃣ Thêm chi tiết hóa đơn
    const chiTietData = cart.map((item) => [
      maHoaDon,
      item.id,
      item.quantity,
      item.price * item.quantity,
    ]);

    await connection.promise().query(
      `INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES ?`,
      [chiTietData]
    );

    // 3️⃣ Cập nhật tồn kho & đã bán
    for (const item of cart) {
      await connection.promise().query(
        `UPDATE tbl_SanPham 
         SET SoLuong = SoLuong - ?, DaBan = DaBan + ?
         WHERE MaSanPham = ?`,
        [item.quantity, item.quantity, item.id]
      );
    }

    // 4️⃣ Cộng xu mới
    if (userId) {
      const diemCong = Math.floor(finalTotal / 100000);
      if (diemCong > 0) {
        await connection.promise().query(
          `UPDATE tbl_TaiKhoan SET TichXu = COALESCE(TichXu, 0) + ? WHERE MaTaiKhoan = ?`,
          [diemCong, userId]
        );
      }
    }

    res.status(201).json({
      message: '✅ Đặt hàng thành công!',
      maHoaDon,
      tongThanhToan: finalTotal,
    });
  } catch (error) {
    console.error('❌ Lỗi xử lý đặt hàng:', error.sqlMessage || error);
    res.status(500).json({ error: 'Lỗi khi xử lý đặt hàng', details: error.message });
  }
};

