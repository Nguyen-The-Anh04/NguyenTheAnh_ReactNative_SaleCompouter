// controllers/customerController.js
const db = require('../models/db');

// Lấy tất cả khách hàng
exports.getAllCustomers = (req, res) => {
  db.query('SELECT * FROM tbl_KhachHang', (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi khi lấy danh sách khách hàng', error: err });
    res.json(results);
  });
};

// Lấy khách hàng theo ID
exports.getCustomerById = (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM tbl_KhachHang WHERE MaKhachHang = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi khi lấy khách hàng', error: err });
    if (results.length === 0) return res.status(404).json({ message: '❌ Không tìm thấy khách hàng' });
    res.json(results[0]);
  });
};

// Thêm khách hàng
exports.createCustomer = (req, res) => {
  const { MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai } = req.body;
  db.query(
    'INSERT INTO tbl_KhachHang (MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai) VALUES (?, ?, ?, ?, ?)',
    [MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Lỗi khi thêm khách hàng', error: err });
      res.status(201).json({ message: '✅ Thêm khách hàng thành công', id: result.insertId });
    }
  );
};

// Cập nhật khách hàng
exports.updateCustomer = (req, res) => {
  const id = req.params.id;
  const { TenKhachHang, GioiTinh, DiaChi, SoDienThoai } = req.body;
  db.query(
    'UPDATE tbl_KhachHang SET TenKhachHang = ?, GioiTinh = ?, DiaChi = ?, SoDienThoai = ? WHERE MaKhachHang = ?',
    [TenKhachHang, GioiTinh, DiaChi, SoDienThoai, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Lỗi khi cập nhật khách hàng', error: err });
      res.json({ message: '✅ Cập nhật khách hàng thành công' });
    }
  );
};

// Xóa khách hàng
exports.deleteCustomer = (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM tbl_KhachHang WHERE MaKhachHang = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Lỗi khi xóa khách hàng', error: err });
    res.json({ message: '🗑️ Xóa khách hàng thành công' });
  });
};
