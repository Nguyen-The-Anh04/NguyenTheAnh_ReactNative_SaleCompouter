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
exports.createChiTiet = (req, res) => {
  const { MaHoaDon, MaSanPham, SoLuong, TongGia } = req.body;
  db.query(
    `INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (?, ?, ?, ?)`,
    [MaHoaDon, MaSanPham, SoLuong, TongGia],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ message: 'Thêm chi tiết hóa đơn thành công', MaChiTietHoaDon: result.insertId });
    }
  );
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
