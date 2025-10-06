// controllers/taiKhoanController.js
const db = require('../models/db');

// Lấy tất cả tài khoản
exports.getAll = (req, res) => {
  const sql = `
    SELECT 
      t.MaTaiKhoan AS id,
      t.TenTaiKhoan AS username,
      t.Email,
      t.LoaiTaiKhoanID AS role,
      c.HoTen AS name
    FROM tbl_TaiKhoan t
    LEFT JOIN ChiTietTaiKhoan c ON t.MaTaiKhoan = c.MaTaiKhoan
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi lấy tài khoản', error: err });
    res.json(results);
  });
};

// Lấy tài khoản theo ID
exports.getById = (req, res) => {
  const id = req.params.id;
  const sql = `
    SELECT 
      t.MaTaiKhoan AS id,
      t.TenTaiKhoan AS username,
      t.Email,
      t.LoaiTaiKhoanID AS role,
      c.HoTen AS name
    FROM tbl_TaiKhoan t
    LEFT JOIN ChiTietTaiKhoan c ON t.MaTaiKhoan = c.MaTaiKhoan
    WHERE t.MaTaiKhoan = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });
    res.json(results[0]);
  });
};

// Đăng ký tài khoản mới
exports.register = (req, res) => {
  const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID = 2, name } = req.body;

  // Kiểm tra tài khoản đã tồn tại chưa
  const checkSql = 'SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? OR Email = ?';
  db.query(checkSql, [TenTaiKhoan, Email], (err, existing) => {
    if (err) return res.status(500).json({ message: 'Lỗi kiểm tra tồn tại', error: err });
    if (existing.length > 0) return res.status(409).json({ message: 'Tên tài khoản hoặc email đã tồn tại' });

    // Thêm tài khoản
    const insertSql = 'INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email) VALUES (?, ?, ?, ?)';
    db.query(insertSql, [LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email], (err2, result) => {
      if (err2) return res.status(500).json({ message: 'Lỗi thêm tài khoản', error: err2 });

      const userId = result.insertId; // 👉 Đây là UserId dùng để lưu vào hóa đơn

      // Thêm thông tin chi tiết
      const detailSql = 'INSERT INTO ChiTietTaiKhoan (MaTaiKhoan, HoTen) VALUES (?, ?)';
      db.query(detailSql, [userId, name || ''], (err3) => {
        if (err3) return res.status(500).json({ message: 'Lỗi lưu thông tin chi tiết', error: err3 });

        return res.status(201).json({
          message: 'Đăng ký thành công',
          user: {
            id: userId,
            username: TenTaiKhoan,
            email: Email,
            role: LoaiTaiKhoanID,
            name,
          }
        });
      });
    });
  });
};

// Đăng nhập
exports.login = (req, res) => {
  const { TenTaiKhoan, Matkhau } = req.query;

  const sql = 'SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? AND Matkhau = ?';
  db.query(sql, [TenTaiKhoan, Matkhau], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi đăng nhập', error: err });

    if (results.length === 0) {
      return res.status(401).json({ message: 'Sai tài khoản hoặc mật khẩu' });
    }

    const user = results[0];
    return res.json({
      message: 'Đăng nhập thành công',
      user: {
        id: user.MaTaiKhoan, // dùng làm UserId
        username: user.TenTaiKhoan,
        email: user.Email,
        loaiTaiKhoan: user.LoaiTaiKhoanID
      }
    });
  });
};

// Cập nhật tài khoản
exports.update = (req, res) => {
  const id = req.params.id;
  const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID, name } = req.body;

  const sql = `
    UPDATE tbl_TaiKhoan 
    SET TenTaiKhoan = ?, Matkhau = ?, Email = ?, LoaiTaiKhoanID = ? 
    WHERE MaTaiKhoan = ?
  `;

  db.query(sql, [TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID, id], (err) => {
    if (err) return res.status(500).json({ message: 'Lỗi cập nhật', error: err });

    const sqlDetail = 'UPDATE ChiTietTaiKhoan SET HoTen = ? WHERE MaTaiKhoan = ?';
    db.query(sqlDetail, [name, id], (err2) => {
      if (err2) return res.status(500).json({ message: 'Lỗi cập nhật chi tiết', error: err2 });

      res.json({ message: 'Cập nhật tài khoản thành công' });
    });
  });
};

// Xoá tài khoản
exports.remove = (req, res) => {
  const id = req.params.id;

  const sqlDetail = 'DELETE FROM ChiTietTaiKhoan WHERE MaTaiKhoan = ?';
  db.query(sqlDetail, [id], (err1) => {
    if (err1) return res.status(500).json({ message: 'Lỗi xoá chi tiết', error: err1 });

    const sql = 'DELETE FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
    db.query(sql, [id], (err2) => {
      if (err2) return res.status(500).json({ message: 'Lỗi xoá tài khoản', error: err2 });
      res.json({ message: 'Xoá tài khoản thành công' });
    });
  });
};
