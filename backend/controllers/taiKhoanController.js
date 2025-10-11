// controllers/taiKhoanController.js
const db = require('../models/db');

// 🟢 LẤY TẤT CẢ TÀI KHOẢN
exports.getAll = (req, res) => {
  const sql = `
    SELECT 
      MaTaiKhoan AS id,
      TenTaiKhoan AS username,
      Email,
      LoaiTaiKhoanID AS role,
      HoTen AS name,
      DiaChi,
      SoDienThoai
    FROM tbl_TaiKhoan
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi lấy danh sách tài khoản', error: err });
    res.json(results);
  });
};

// 🟢 LẤY THEO ID
exports.getById = (req, res) => {
  const id = req.params.id;
  const sql = `
    SELECT 
      MaTaiKhoan AS id,
      TenTaiKhoan AS username,
      Email,
      LoaiTaiKhoanID AS role,
      HoTen AS name,
      DiaChi,
      SoDienThoai
    FROM tbl_TaiKhoan
    WHERE MaTaiKhoan = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });
    res.json(results[0]);
  });
};

// 🟢 ĐĂNG KÝ
exports.register = (req, res) => {
  const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID = 2, HoTen, DiaChi, SoDienThoai } = req.body;

  // Kiểm tra trùng
  const checkSql = 'SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? OR Email = ?';
  db.query(checkSql, [TenTaiKhoan, Email], (err, existing) => {
    if (err) return res.status(500).json({ message: 'Lỗi kiểm tra tài khoản', error: err });
    if (existing.length > 0) return res.status(409).json({ message: 'Tên tài khoản hoặc email đã tồn tại' });

    // Thêm tài khoản
    const insertSql = `
      INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen, DiaChi, SoDienThoai)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(insertSql, [LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen || '', DiaChi || '', SoDienThoai || ''], (err2, result) => {
      if (err2) return res.status(500).json({ message: 'Lỗi thêm tài khoản', error: err2 });

      res.status(201).json({
        message: 'Đăng ký thành công',
        user: {
          id: result.insertId,
          username: TenTaiKhoan,
          email: Email,
          role: LoaiTaiKhoanID,
          name: HoTen,
          diaChi: DiaChi,
          soDienThoai: SoDienThoai
        }
      });
    });
  });
};

// 🟢 ĐĂNG NHẬP
exports.login = (req, res) => {
  const { TenTaiKhoan, Matkhau } = req.query;

  const sql = `
    SELECT 
      MaTaiKhoan, TenTaiKhoan, Email, LoaiTaiKhoanID, HoTen, DiaChi, SoDienThoai
    FROM tbl_TaiKhoan
    WHERE (TenTaiKhoan = ? OR Email = ?) AND Matkhau = ?
  `;
  db.query(sql, [TenTaiKhoan, TenTaiKhoan, Matkhau], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi đăng nhập', error: err });
    if (results.length === 0) return res.status(401).json({ message: 'Sai tài khoản hoặc mật khẩu' });

    const u = results[0];
    res.json({
  message: 'Đăng nhập thành công',
  user: {
    id: u.MaTaiKhoan,
    username: u.TenTaiKhoan,
    email: u.Email,
    loaiTaiKhoan: u.LoaiTaiKhoanID, // ✅ sửa lại tên này
    name: u.HoTen,
    diaChi: u.DiaChi,
    soDienThoai: u.SoDienThoai
  }
});

  });
};

// 🟢 CẬP NHẬT
exports.update = (req, res) => {
  const id = req.params.id;
  const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID, HoTen, DiaChi, SoDienThoai } = req.body;

  const getSql = 'SELECT * FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
  db.query(getSql, [id], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
    if (rows.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });

    const current = rows[0];
    const updateSql = `
      UPDATE tbl_TaiKhoan
      SET TenTaiKhoan = ?, Matkhau = ?, Email = ?, LoaiTaiKhoanID = ?, 
          HoTen = ?, DiaChi = ?, SoDienThoai = ?
      WHERE MaTaiKhoan = ?
    `;
    db.query(updateSql, [
      TenTaiKhoan || current.TenTaiKhoan,
      Matkhau || current.Matkhau,
      Email || current.Email,
      LoaiTaiKhoanID || current.LoaiTaiKhoanID,
      HoTen || current.HoTen,
      DiaChi || current.DiaChi,
      SoDienThoai || current.SoDienThoai,
      id
    ], (err2) => {
      if (err2) return res.status(500).json({ message: 'Lỗi cập nhật', error: err2 });
      res.json({ message: '✅ Cập nhật tài khoản thành công' });
    });
  });
};

// 🟢 XOÁ TÀI KHOẢN
exports.remove = (req, res) => {
  const id = req.params.id;
  const sql = 'DELETE FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: 'Lỗi xoá tài khoản', error: err });
    res.json({ message: '🗑️ Xoá tài khoản thành công' });
  });
};

// 🟢 ĐỔI MẬT KHẨU
exports.changePassword = (req, res) => {
  const { id } = req.params;
  const { oldPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM tbl_TaiKhoan WHERE MaTaiKhoan = ? AND Matkhau = ?';
  db.query(sql, [id, oldPassword], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Lỗi kiểm tra mật khẩu', error: err });
    if (rows.length === 0) return res.status(400).json({ message: 'Mật khẩu cũ không đúng' });

    const updateSql = 'UPDATE tbl_TaiKhoan SET Matkhau = ? WHERE MaTaiKhoan = ?';
    db.query(updateSql, [newPassword, id], (err2) => {
      if (err2) return res.status(500).json({ message: 'Lỗi cập nhật mật khẩu', error: err2 });
      res.json({ message: '🔒 Đổi mật khẩu thành công' });
    });
  });
};
