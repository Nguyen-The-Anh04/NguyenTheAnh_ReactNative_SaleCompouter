const db = require('../models/db');

// GET all employees
exports.getAllEmployees = (req, res) => {
  db.query("SELECT * FROM tbl_nhanvien", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// GET employee by id
exports.getEmployeeById = (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM tbl_nhanvien WHERE MaNhanVien = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy nhân viên" });
    res.json(results[0]);
  });
};

// POST create employee
exports.createEmployee = (req, res) => {
  const { TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email } = req.body;

  const sql = `
    INSERT INTO tbl_nhanvien (TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({ MaNhanVien: result.insertId, TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email });
  });
};

// PUT update employee
exports.updateEmployee = (req, res) => {
  const id = req.params.id;
  const { TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email } = req.body;

  const sql = `
    UPDATE tbl_nhanvien
    SET TenNhanVien = ?, GioiTinh = ?, DiaChi = ?, SoDienThoai = ?, Email = ?
    WHERE MaNhanVien = ?
  `;

  db.query(sql, [TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy nhân viên để cập nhật" });
    res.json({ message: "✅ Đã cập nhật nhân viên", MaNhanVien: id });
  });
};

// DELETE employee
exports.deleteEmployee = (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM tbl_nhanvien WHERE MaNhanVien = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy nhân viên để xoá" });
    res.json({ message: `🗑️ Đã xoá nhân viên có ID: ${id}` });
  });
};
