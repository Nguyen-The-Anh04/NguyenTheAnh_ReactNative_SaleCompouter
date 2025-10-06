const db = require("../models/db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ✅ Cấu hình lưu file ảnh vào /public/images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "public/images";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // tránh trùng tên
  },
});

exports.upload = multer({ storage }).single("image");

// ------------------ GET all categories ------------------
exports.getAllCategories = (req, res) => {
  db.query("SELECT * FROM tbl_LoaiHang", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// ------------------ GET category by ID ------------------
exports.getCategoryById = (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM tbl_LoaiHang WHERE MaLoaiHang = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy loại hàng" });
    res.json(results[0]);
  });
};

// ------------------ CREATE category ------------------
exports.createCategory = (req, res) => {
  const { MaLoaiHang, TenLoaiHang } = req.body;
  const HinhAnh = req.file ? `/images/${req.file.filename}` : null;

  if (!MaLoaiHang || !TenLoaiHang) {
    return res.status(400).json({ message: "❌ Thiếu thông tin MaLoaiHang hoặc TenLoaiHang" });
  }

  const sql = `INSERT INTO tbl_LoaiHang (MaLoaiHang, TenLoaiHang, HinhAnh) VALUES (?, ?, ?)`;
  db.query(sql, [MaLoaiHang, TenLoaiHang, HinhAnh], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ MaLoaiHang, TenLoaiHang, HinhAnh });
  });
};

// ------------------ UPDATE category ------------------
exports.updateCategory = (req, res) => {
  const id = req.params.id;
  const { TenLoaiHang } = req.body;
  const HinhAnh = req.file ? `/images/${req.file.filename}` : null;

  if (!TenLoaiHang && !HinhAnh) {
    return res.status(400).json({ message: "❌ Cần ít nhất 1 thông tin để cập nhật" });
  }

  let sql, params;

  if (HinhAnh) {
    sql = `UPDATE tbl_LoaiHang SET TenLoaiHang = ?, HinhAnh = ? WHERE MaLoaiHang = ?`;
    params = [TenLoaiHang, HinhAnh, id];
  } else {
    sql = `UPDATE tbl_LoaiHang SET TenLoaiHang = ? WHERE MaLoaiHang = ?`;
    params = [TenLoaiHang, id];
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy loại hàng để cập nhật" });
    res.json({ message: "✅ Đã cập nhật loại hàng", MaLoaiHang: id });
  });
};

// ------------------ DELETE category ------------------
exports.deleteCategory = (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM tbl_LoaiHang WHERE MaLoaiHang = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy loại hàng để xoá" });
    res.json({ message: `🗑️ Đã xoá loại hàng có ID: ${id}` });
  });
};
