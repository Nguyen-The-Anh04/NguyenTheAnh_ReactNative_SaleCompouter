const db = require('../models/db');

// ======================= GET ALL =======================
// exports.getAllProducts = (req, res) => {
//   db.query("SELECT * FROM tbl_SanPham", (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results);
//   });
// };
exports.getAllProducts = (req, res) => {
  const sqlProduct = "SELECT * FROM tbl_SanPham";

  db.query(sqlProduct, async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    const productsWithImages = await Promise.all(
      results.map((product) => {
        return new Promise((resolve, reject) => {
          db.query(
            "SELECT DuongDan FROM tbl_HinhAnhPhu WHERE MaSanPham = ?",
            [product.MaSanPham],
            (err, extraResults) => {
              if (err) return reject(err);

              product.HinhAnhPhu = extraResults.map((row) => row.DuongDan);
              resolve(product);
            }
          );
        });
      })
    );

    res.json(productsWithImages);
  });
};



// ======================= GET BY ID =======================
// exports.getProductById = (req, res) => {
//   const id = req.params.id;
//   db.query("SELECT * FROM tbl_SanPham WHERE MaSanPham = ?", [id], (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy sản phẩm" });
//     res.json(results[0]);
//   });
// };
exports.getProductById = (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM tbl_SanPham WHERE MaSanPham = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "❌ Không tìm thấy sản phẩm" });

    const product = results[0];

    db.query("SELECT DuongDan FROM tbl_HinhAnhPhu WHERE MaSanPham = ?", [id], (err2, extraResults) => {
      if (err2) return res.status(500).json({ error: err2.message });

      product.HinhAnhPhu = extraResults.map((row) => row.DuongDan);
      res.json(product);
    });
  });
};

// ======================= CREATE =======================
exports.createProduct = (req, res) => {
  console.log("📥 BODY nhận được:", req.body);
  console.log("📷 FILE nhận được:", req.file);

  const { TenSanPham, MaLoaiHang, SoLuong, MoTa, TrangThai, Gia } = req.body;
  const HinhAnh = req.file?.filename || null; // lấy tên file từ multer

  const sql = `
    INSERT INTO tbl_SanPham (TenSanPham, MaLoaiHang, SoLuong, MoTa, TrangThai, HinhAnh, Gia)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [TenSanPham, MaLoaiHang, SoLuong, MoTa, TrangThai, HinhAnh, Gia], (err, result) => {
    if (err) {
      console.error("🔥 Lỗi khi thêm sản phẩm:", err);
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      MaSanPham: result.insertId,
      TenSanPham,
      MaLoaiHang,
      SoLuong,
      MoTa,
      TrangThai,
      HinhAnh,
      Gia
    });
  });
};




// ✅ CẬP NHẬT SẢN PHẨM CÓ UPLOAD ẢNH
// =========================================
exports.updateProduct = (req, res) => {
  const id = req.params.id;

  const TenSanPham = req.body.TenSanPham;
  const Gia = req.body.Gia;

  // 👉 Nếu có file upload thì cập nhật ảnh mới
  const HinhAnh = req.file ? `/img/Maytinh/${req.file.filename}` : null;

  let sql = '';
  let params = [];

  if (HinhAnh) {
    sql = `
      UPDATE tbl_SanPham
      SET TenSanPham = ?, Gia = ?, HinhAnh = ?
      WHERE MaSanPham = ?
    `;
    params = [TenSanPham, Gia, HinhAnh, id];
  } else {
    sql = `
      UPDATE tbl_SanPham
      SET TenSanPham = ?, Gia = ?
      WHERE MaSanPham = ?
    `;
    params = [TenSanPham, Gia, id];
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Không tìm thấy sản phẩm để cập nhật" });
    }

    res.json({ message: "✅ Đã cập nhật sản phẩm", MaSanPham: id });
  });
};

// ======================= DELETE =======================
exports.deleteProduct = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM tbl_SanPham WHERE MaSanPham = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ Không tìm thấy sản phẩm để xoá" });
    }

    res.json({ message: `🗑️ Đã xoá sản phẩm có ID: ${id}` });
  });
};

// ======================= SEARCH PRODUCTS =======================
// controllers/productController.js
exports.searchProducts = (req, res) => {
  const keyword = req.query.q;
  console.log("🔍 keyword nhận được:", keyword);

  if (!keyword) {
    return res.status(400).json({ message: "❌ Thiếu từ khóa tìm kiếm (q)" });
  }

const sql = "SELECT * FROM tbl_SanPham WHERE TenSanPham LIKE ? COLLATE utf8mb4_general_ci";
  const searchValue = `%${keyword}%`;

  console.log("🔍 SQL chạy:", sql, "=>", searchValue);

  db.query(sql, [searchValue], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results);
  });
};

