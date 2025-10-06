const db = require('../models/db');

// GET all reviews
exports.getAllReviews = (req, res) => {
  db.query("SELECT * FROM DanhGia", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// GET review by ID
exports.getReviewById = (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM DanhGia WHERE DanhGiaID = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy đánh giá" });
    res.json(results[0]);
  });
};

// POST create review
exports.createReview = (req, res) => {
  const { UserID, SanPhamID, NoiDung, SoSao } = req.body;

  if (!UserID || !SanPhamID || !SoSao) {
    return res.status(400).json({ message: "❌ Thiếu thông tin UserID, SanPhamID hoặc SoSao" });
  }

  const sql = `INSERT INTO DanhGia (UserID, SanPhamID, NoiDung, SoSao) VALUES (?, ?, ?, ?)`;

  db.query(sql, [UserID, SanPhamID, NoiDung, SoSao], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "✅ Đã thêm đánh giá",
      DanhGiaID: result.insertId,
      UserID,
      SanPhamID,
      NoiDung,
      SoSao,
    });
  });
};

// PUT update review
exports.updateReview = (req, res) => {
  const id = req.params.id;
  const { NoiDung, SoSao } = req.body;

  if (!NoiDung && !SoSao) {
    return res.status(400).json({ message: "❌ Cần nhập ít nhất 1 thông tin để cập nhật (NoiDung hoặc SoSao)" });
  }

  const sql = `UPDATE DanhGia SET NoiDung = ?, SoSao = ? WHERE DanhGiaID = ?`;

  db.query(sql, [NoiDung, SoSao, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy đánh giá để cập nhật" });

    res.json({ message: "✅ Đã cập nhật đánh giá", DanhGiaID: id });
  });
};

// DELETE review
exports.deleteReview = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM DanhGia WHERE DanhGiaID = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy đánh giá để xoá" });

    res.json({ message: `🗑️ Đã xoá đánh giá có ID: ${id}` });
  });
};
