const db = require("../models/db");

// Lấy tất cả phản hồi
exports.getAllReplies = (req, res) => {
  db.query("SELECT * FROM PhanHoiDanhGia ORDER BY NgayPhanHoi DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Lấy phản hồi theo DanhGiaID
exports.getRepliesByReview = (req, res) => {
  const { danhGiaId } = req.params;
  db.query(
    "SELECT * FROM PhanHoiDanhGia WHERE DanhGiaID = ? ORDER BY NgayPhanHoi DESC",
    [danhGiaId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};

// Admin thêm phản hồi
exports.createReply = (req, res) => {
  const { DanhGiaID, AdminID, NoiDung } = req.body;
  if (!DanhGiaID || !AdminID || !NoiDung) {
    return res.status(400).json({ message: "Thiếu DanhGiaID, AdminID hoặc NộiDung" });
  }

  const sql = "INSERT INTO PhanHoiDanhGia (DanhGiaID, AdminID, NoiDung) VALUES (?, ?, ?)";
  db.query(sql, [DanhGiaID, AdminID, NoiDung], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "✅ Đã thêm phản hồi",
      PhanHoiID: result.insertId,
      DanhGiaID,
      AdminID,
      NoiDung,
    });
  });
};

// PUT: sửa phản hồi (hoặc thêm phản hồi nhanh trong bảng danhgia)
exports.updateReply = (req, res) => {
  const { id } = req.params; // PhanHoiID
  const { NoiDung } = req.body;

  if (!NoiDung) {
    return res.status(400).json({ message: "❌ Nội dung phản hồi không được trống" });
  }

  const sql = "UPDATE PhanHoiDanhGia SET NoiDung = ? WHERE PhanHoiID = ?";
  db.query(sql, [NoiDung, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy phản hồi" });

    res.json({ message: "✅ Đã cập nhật phản hồi", PhanHoiID: id, NoiDung });
  });
};

// Xóa phản hồi
exports.deleteReply = (req, res) => {
  const { id } = req.params; // PhanHoiID
  const sql = "DELETE FROM PhanHoiDanhGia WHERE PhanHoiID = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "❌ Không tìm thấy phản hồi" });

    res.json({ message: "✅ Đã xóa phản hồi", PhanHoiID: id });
  });
};
