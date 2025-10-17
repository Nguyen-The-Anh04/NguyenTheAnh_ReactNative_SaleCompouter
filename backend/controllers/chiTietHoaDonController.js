const db = require('../models/db');

// Lấy tất cả chi tiết hóa đơn theo mã hóa đơn
exports.getChiTietByHoaDon = (req, res) => {
  const { maHoaDon } = req.params;
  db.query(
    `SELECT cthd.*, sp.TenSanPham 
     FROM tbl_ChiTietHoaDon cthd
     JOIN tbl_SanPham sp ON cthd.MaSanPham = sp.MaSanPham
     WHERE MaHoaDon=?`,
    [maHoaDon],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
};

// Lấy tất cả chi tiết hóa đơn
exports.getAllChiTiet = (req, res) => {
  db.query(
    `SELECT cthd.*, sp.TenSanPham 
     FROM tbl_ChiTietHoaDon cthd
     JOIN tbl_SanPham sp ON cthd.MaSanPham = sp.MaSanPham`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
};

// Thêm chi tiết hóa đơn
// exports.createChiTiet = (req, res) => {
//   const { MaHoaDon, MaSanPham, SoLuong, TongGia } = req.body;
//   db.query(
//     `INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (?, ?, ?, ?)`,
//     [MaHoaDon, MaSanPham, SoLuong, TongGia],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.status(201).json({ message: 'Thêm chi tiết hóa đơn thành công', MaChiTietHoaDon: result.insertId });
//     }
//   );
// };
exports.createChiTiet = async (req, res) => {
  const { MaHoaDon, MaSanPham, SoLuong, TongGia } = req.body;

  try {
    // 1️⃣ Thêm chi tiết hóa đơn
    const [result] = await db.query(
      `INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (?, ?, ?, ?)`,
      [MaHoaDon, MaSanPham, SoLuong, TongGia]
    );

    // 2️⃣ Cập nhật lại số lượng sản phẩm
    await db.query(
      `UPDATE tbl_SanPham 
       SET SoLuong = SoLuong - ?, DaBan = DaBan + ?
       WHERE MaSanPham = ?`,
      [SoLuong, SoLuong, MaSanPham]
    );

    // 3️⃣ Trả kết quả
    res.status(201).json({
      message: 'Thêm chi tiết hóa đơn thành công và cập nhật số lượng sản phẩm',
      MaChiTietHoaDon: result.insertId
    });
  } catch (err) {
    console.error("❌ Lỗi khi thêm chi tiết hóa đơn:", err);
    res.status(500).json({ error: err.message });
  }
};


// Xóa chi tiết hóa đơn
exports.deleteChiTiet = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tbl_ChiTietHoaDon WHERE MaChiTietHoaDon=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Xóa chi tiết hóa đơn thành công' });
  });
};

// Cập nhật chi tiết hóa đơn
// exports.updateChiTiet = (req, res) => {
//   const { id } = req.params;
//   const { SoLuong, TongGia } = req.body;

//   db.query(
//     `UPDATE tbl_ChiTietHoaDon SET SoLuong=?, TongGia=? WHERE MaChiTietHoaDon=?`,
//     [SoLuong, TongGia, id],
//     (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.json({ message: 'Cập nhật chi tiết hóa đơn thành công' });
//     }
//   );
// };
