const db = require('../models/db');

exports.login = (req, res) => {
  const { TenTaiKhoan, Matkhau } = req.body;

  const sql = `SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? AND Matkhau = ?`;

  db.query(sql, [TenTaiKhoan, Matkhau], (err, results) => {
    if (err) return res.status(500).json({ message: 'Lỗi máy chủ', error: err });

    if (results.length > 0) {
      const user = results[0];
      res.status(200).json({
        message: 'Đăng nhập thành công',
        user: {
          id: user.MaTaiKhoan,
          username: user.TenTaiKhoan,
          email: user.Email,
          loaiTaiKhoan: user.LoaiTaiKhoanID
        }
      });
    } else {
      res.status(401).json({ message: 'Sai tài khoản hoặc mật khẩu' });
    }
  });
};
