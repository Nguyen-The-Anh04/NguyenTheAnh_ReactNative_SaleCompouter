const db = require('../models/db');

// Lấy tất cả tài khoản (kèm thông tin chi tiết & loại)
exports.getAllUsers = (req, res) => {
  const query = `
    SELECT tk.MaTaiKhoan, tk.TenTaiKhoan, tk.Email, tk.LoaiTaiKhoanID, 
           ltk.TenLoaiTaiKhoan,
           ct.HoTen, ct.DiaChi, ct.SoDienThoai
    FROM tbl_TaiKhoan tk
    LEFT JOIN LoaiTaiKhoan ltk ON tk.LoaiTaiKhoanID = ltk.LoaiTaiKhoanID
    LEFT JOIN ChiTietTaiKhoan ct ON tk.MaTaiKhoan = ct.MaTaiKhoan
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Lấy 1 user theo ID
exports.getUserById = (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT tk.MaTaiKhoan, tk.TenTaiKhoan, tk.Email, tk.LoaiTaiKhoanID, 
           ltk.TenLoaiTaiKhoan,
           ct.HoTen, ct.DiaChi, ct.SoDienThoai
    FROM tbl_TaiKhoan tk
    LEFT JOIN LoaiTaiKhoan ltk ON tk.LoaiTaiKhoanID = ltk.LoaiTaiKhoanID
    LEFT JOIN ChiTietTaiKhoan ct ON tk.MaTaiKhoan = ct.MaTaiKhoan
    WHERE tk.MaTaiKhoan = ?
  `;
  db.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: "Không tìm thấy user" });
    res.json(results[0]);
  });
};

// Tạo user mới
exports.createUser = (req, res) => {
  const { LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen, DiaChi, SoDienThoai } = req.body;

  // 1. Thêm vào tbl_TaiKhoan
  const insertUser = `
    INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email) 
    VALUES (?, ?, ?, ?)
  `;
  db.query(insertUser, [LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    const maTaiKhoan = result.insertId;

    // 2. Thêm vào ChiTietTaiKhoan
    const insertDetail = `
      INSERT INTO ChiTietTaiKhoan (MaTaiKhoan, HoTen, DiaChi, SoDienThoai)
      VALUES (?, ?, ?, ?)
    `;
    db.query(insertDetail, [maTaiKhoan, HoTen, DiaChi, SoDienThoai], (err2) => {
      if (err2) return res.status(500).json({ error: err2 });

      res.status(201).json({ message: "Tạo user thành công", MaTaiKhoan: maTaiKhoan });
    });
  });
};

// Cập nhật user
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen, DiaChi, SoDienThoai } = req.body;

  const updateUser = `
    UPDATE tbl_TaiKhoan 
    SET LoaiTaiKhoanID=?, TenTaiKhoan=?, Matkhau=?, Email=? 
    WHERE MaTaiKhoan=?
  `;
  db.query(updateUser, [LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, id], (err) => {
    if (err) return res.status(500).json({ error: err });

    const updateDetail = `
      UPDATE ChiTietTaiKhoan 
      SET HoTen=?, DiaChi=?, SoDienThoai=? 
      WHERE MaTaiKhoan=?
    `;
    db.query(updateDetail, [HoTen, DiaChi, SoDienThoai, id], (err2) => {
      if (err2) return res.status(500).json({ error: err2 });

      res.json({ message: "Cập nhật user thành công" });
    });
  });
};

// Xóa user
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  // Xóa chi tiết trước
  db.query('DELETE FROM ChiTietTaiKhoan WHERE MaTaiKhoan=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });

    // Xóa tài khoản
    db.query('DELETE FROM tbl_TaiKhoan WHERE MaTaiKhoan=?', [id], (err2) => {
      if (err2) return res.status(500).json({ error: err2 });
      res.json({ message: "Xóa user thành công" });
    });
  });
};
