// const db = require('../models/db');

// // ✅ GET tất cả đánh giá
// exports.getAllReviews = (req, res) => {
//   db.query("SELECT * FROM DanhGia", (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results);
//   });
// };

// // ✅ GET đánh giá theo ID
// exports.getReviewById = (req, res) => {
//   const id = req.params.id;
//   db.query("SELECT * FROM DanhGia WHERE DanhGiaID = ?", [id], (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy đánh giá" });
//     res.json(results[0]);
//   });
// };

// // ✅ POST tạo đánh giá (đã kiểm tra nghiệp vụ)
// exports.createReview = (req, res) => {
//   const { UserID, SanPhamID, NoiDung, SoSao } = req.body;

//   console.log("📥 Dữ liệu nhận từ FE:", { UserID, SanPhamID, NoiDung, SoSao });

//   // Kiểm tra dữ liệu đầu vào
//   if (!UserID || !SanPhamID || !SoSao) {
//     return res.status(400).json({ message: "❌ Thiếu thông tin UserID, SanPhamID hoặc SoSao" });
//   }

//   const sql = `INSERT INTO DanhGia (UserID, SanPhamID, NoiDung, SoSao) VALUES (?, ?, ?, ?)`;

//   db.query(sql, [UserID, SanPhamID, NoiDung, SoSao], (err, result) => {
//     if (err) {
//       console.error("❌ Lỗi khi insert đánh giá:", err);  // Xem lỗi SQL ở đây
//       return res.status(500).json({ error: err.message });
//     }

//     res.status(201).json({
//       message: "✅ Đã thêm đánh giá",
//       DanhGiaID: result.insertId,
//       UserID,
//       SanPhamID,
//       NoiDung,
//       SoSao,
//     });
//   });
// };

// // ✅ PUT cập nhật đánh giá
// exports.updateReview = (req, res) => {
//   const id = req.params.id;
//   const { NoiDung, SoSao } = req.body;

//   if (!NoiDung && !SoSao) {
//     return res.status(400).json({
//       message: "❌ Cần nhập ít nhất 1 thông tin để cập nhật (NoiDung hoặc SoSao)",
//     });
//   }

//   const sql = `UPDATE DanhGia SET NoiDung = ?, SoSao = ? WHERE DanhGiaID = ?`;

//   db.query(sql, [NoiDung, SoSao, id], (err, result) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "❌ Không tìm thấy đánh giá để cập nhật" });
//     }

//     res.json({ message: "✅ Đã cập nhật đánh giá", DanhGiaID: id });
//   });
// };

// // ✅ DELETE xoá đánh giá
// exports.deleteReview = (req, res) => {
//   const id = req.params.id;

//   db.query("DELETE FROM DanhGia WHERE DanhGiaID = ?", [id], (err, result) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "❌ Không tìm thấy đánh giá để xoá" });
//     }

//     res.json({ message: `🗑️ Đã xoá đánh giá có ID: ${id}` });
//   });
// };

const db = require('../models/db');

/**
 * 🟢 LẤY TẤT CẢ ĐÁNH GIÁ
 */
exports.getAllReviews = (req, res) => {
  const sql = `
    SELECT dg.*, ph.NoiDung AS PhanHoiNoiDung, ph.NgayPhanHoi
    FROM DanhGia dg
    LEFT JOIN PhanHoiDanhGia ph ON dg.DanhGiaID = ph.DanhGiaID
    ORDER BY dg.NgayTao DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

/**
 * 🟢 LẤY ĐÁNH GIÁ THEO ID
 */
exports.getReviewById = (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT dg.*, ph.NoiDung AS PhanHoiNoiDung, ph.NgayPhanHoi
    FROM DanhGia dg
    LEFT JOIN PhanHoiDanhGia ph ON dg.DanhGiaID = ph.DanhGiaID
    WHERE dg.DanhGiaID = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "❌ Không tìm thấy đánh giá" });
    res.json(results[0]);
  });
};

/**
 * 🟢 TẠO MỚI ĐÁNH GIÁ
 */
exports.createReview = (req, res) => {
  const { UserID, SanPhamID, NoiDung, SoSao } = req.body;
  console.log("📥 Nhận dữ liệu FE:", { UserID, SanPhamID, NoiDung, SoSao });

  if (!UserID || !SanPhamID || !SoSao) {
    return res.status(400).json({
      message: "❌ Thiếu thông tin: UserID, SanPhamID hoặc SoSao",
    });
  }

  const sql = `
    INSERT INTO DanhGia (UserID, SanPhamID, NoiDung, SoSao, NgayTao)
    VALUES (?, ?, ?, ?, NOW())
  `;

  db.query(sql, [UserID, SanPhamID, NoiDung || "", SoSao], (err, result) => {
    if (err) {
      console.error("❌ Lỗi khi insert đánh giá:", err);
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "✅ Đã thêm đánh giá thành công",
      DanhGiaID: result.insertId,
      UserID,
      SanPhamID,
      NoiDung,
      SoSao,
    });
  });
};

/**
 * 🟢 CẬP NHẬT ĐÁNH GIÁ
 */
exports.updateReview = (req, res) => {
  const { id } = req.params;
  const { NoiDung, SoSao } = req.body;

  if (!NoiDung && !SoSao) {
    return res.status(400).json({
      message: "❌ Cần ít nhất 1 thông tin để cập nhật (NoiDung hoặc SoSao)",
    });
  }

  const sql = `
    UPDATE DanhGia SET NoiDung = ?, SoSao = ? WHERE DanhGiaID = ?
  `;
  db.query(sql, [NoiDung || null, SoSao || null, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "❌ Không tìm thấy đánh giá" });

    res.json({ message: "✅ Cập nhật đánh giá thành công", DanhGiaID: id });
  });
};

/**
 * 🟢 XOÁ ĐÁNH GIÁ
 */
exports.deleteReview = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM DanhGia WHERE DanhGiaID = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "❌ Không tìm thấy đánh giá" });

    res.json({ message: `🗑️ Đã xoá đánh giá có ID: ${id}` });
  });
};

/**
 * 🟢 LẤY DANH SÁCH ĐÁNH GIÁ CỦA USER + PHẢN HỒI ADMIN
 */
exports.getReviewsByUser = (req, res) => {
  const { userId } = req.params;

  const sql = `
  SELECT 
    dg.DanhGiaID,
    dg.SanPhamID,
    sp.TenSanPham,
    sp.HinhAnh,
    dg.NoiDung AS DanhGiaNoiDung,
    dg.SoSao,
    dg.NgayTao,
    ph.NoiDung AS PhanHoiNoiDung,
    ph.NgayPhanHoi
  FROM DanhGia dg
  JOIN tbl_sanpham sp ON dg.SanPhamID = sp.MaSanPham
  LEFT JOIN PhanHoiDanhGia ph ON dg.DanhGiaID = ph.DanhGiaID
  WHERE dg.UserID = ?
  ORDER BY dg.NgayTao DESC;
`;


  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ Lỗi khi lấy đánh giá user:", err);
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
};

/**
 * 🟢 ADMIN TRẢ LỜI (PHẢN HỒI) MỘT ĐÁNH GIÁ
 */
exports.replyToReview = (req, res) => {
  const { DanhGiaID } = req.params;
  const { NoiDung } = req.body;

  if (!NoiDung) {
    return res.status(400).json({ message: "❌ Phản hồi không được để trống" });
  }

  const sql = `
    INSERT INTO PhanHoiDanhGia (DanhGiaID, NoiDung, NgayPhanHoi)
    VALUES (?, ?, NOW())
    ON DUPLICATE KEY UPDATE NoiDung = VALUES(NoiDung), NgayPhanHoi = NOW()
  `;

  db.query(sql, [DanhGiaID, NoiDung], (err) => {
    if (err) {
      console.error("❌ Lỗi khi phản hồi:", err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "✅ Phản hồi đánh giá thành công" });
  });
};

/**
 * 🟢 LẤY DANH SÁCH SẢN PHẨM ĐÃ MUA CỦA USER
 * Bao gồm cả sản phẩm đã và chưa đánh giá
 */
exports.getUserDanhGia = (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT 
      sp.MaSanPham,
      sp.TenSanPham,
      sp.HinhAnh,
      sp.Gia,
      dg.DanhGiaID,
      dg.SoSao,
      dg.NoiDung AS DanhGiaNoiDung,
      dg.NgayTao,
      ph.NoiDung AS PhanHoiNoiDung,
      ph.NgayPhanHoi
    FROM tbl_chitiethoadon cthd
    JOIN tbl_hoadon hd ON cthd.MaHoaDon = hd.MaHoaDon
    JOIN tbl_sanpham sp ON cthd.MaSanPham = sp.MaSanPham
    LEFT JOIN DanhGia dg ON dg.SanPhamID = sp.MaSanPham AND dg.UserID = hd.MaKhachHang
    LEFT JOIN PhanHoiDanhGia ph ON ph.DanhGiaID = dg.DanhGiaID
    WHERE hd.MaKhachHang = ?
    ORDER BY dg.NgayTao DESC, sp.TenSanPham ASC;
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ Lỗi truy vấn SQL:", err);
      return res.status(500).json({ message: "Lỗi truy vấn CSDL" });
    }
    res.json(results);
  });
};
