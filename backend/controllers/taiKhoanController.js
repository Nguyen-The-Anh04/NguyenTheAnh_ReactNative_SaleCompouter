// // controllers/taiKhoanController.js
// const db = require('../models/db');

// // 🟢 LẤY TẤT CẢ TÀI KHOẢN
// exports.getAll = (req, res) => {
//   const sql = `
//     SELECT 
//       MaTaiKhoan AS id,
//       TenTaiKhoan AS username,
//       Email,
//       LoaiTaiKhoanID AS role,
//       HoTen AS name,
//       DiaChi,
//       SoDienThoai
//     FROM tbl_TaiKhoan
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: 'Lỗi lấy danh sách tài khoản', error: err });
//     res.json(results);
//   });
// };

// // 🟢 LẤY THEO ID
// exports.getById = (req, res) => {
//   const id = req.params.id;
//   const sql = `
//     SELECT 
//       MaTaiKhoan AS id,
//       TenTaiKhoan AS username,
//       Email,
//       LoaiTaiKhoanID AS role,
//       HoTen AS name,
//       DiaChi,
//       SoDienThoai
//     FROM tbl_TaiKhoan
//     WHERE MaTaiKhoan = ?
//   `;
//   db.query(sql, [id], (err, results) => {
//     if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
//     if (results.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });
//     res.json(results[0]);
//   });
// };

// // 🟢 ĐĂNG KÝ
// exports.register = (req, res) => {
//   const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID = 2, HoTen, DiaChi, SoDienThoai } = req.body;

//   // Kiểm tra trùng
//   const checkSql = 'SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? OR Email = ?';
//   db.query(checkSql, [TenTaiKhoan, Email], (err, existing) => {
//     if (err) return res.status(500).json({ message: 'Lỗi kiểm tra tài khoản', error: err });
//     if (existing.length > 0) return res.status(409).json({ message: 'Tên tài khoản hoặc email đã tồn tại' });

//     // Thêm tài khoản
//     const insertSql = `
//       INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen, DiaChi, SoDienThoai)
//       VALUES (?, ?, ?, ?, ?, ?, ?)
//     `;
//     db.query(insertSql, [LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen || '', DiaChi || '', SoDienThoai || ''], (err2, result) => {
//       if (err2) return res.status(500).json({ message: 'Lỗi thêm tài khoản', error: err2 });

//       res.status(201).json({
//         message: 'Đăng ký thành công',
//         user: {
//           id: result.insertId,
//           username: TenTaiKhoan,
//           email: Email,
//           role: LoaiTaiKhoanID,
//           name: HoTen,
//           diaChi: DiaChi,
//           soDienThoai: SoDienThoai
//         }
//       });
//     });
//   });
// };

// // 🟢 ĐĂNG NHẬP
// exports.login = (req, res) => {
//   const { TenTaiKhoan, Matkhau } = req.query;

//   const sql = `
//     SELECT 
//       MaTaiKhoan, TenTaiKhoan, Email, LoaiTaiKhoanID, HoTen, DiaChi, SoDienThoai
//     FROM tbl_TaiKhoan
//     WHERE (TenTaiKhoan = ? OR Email = ?) AND Matkhau = ?
//   `;
//   db.query(sql, [TenTaiKhoan, TenTaiKhoan, Matkhau], (err, results) => {
//     if (err) return res.status(500).json({ message: 'Lỗi đăng nhập', error: err });
//     if (results.length === 0) return res.status(401).json({ message: 'Sai tài khoản hoặc mật khẩu' });

//     const u = results[0];
//     res.json({
//   message: 'Đăng nhập thành công',
//   user: {
//     id: u.MaTaiKhoan,
//     username: u.TenTaiKhoan,
//     email: u.Email,
//     loaiTaiKhoan: u.LoaiTaiKhoanID, // ✅ sửa lại tên này
//     name: u.HoTen,
//     diaChi: u.DiaChi,
//     soDienThoai: u.SoDienThoai
//   }
// });

//   });
// };

// // 🟢 CẬP NHẬT
// exports.update = (req, res) => {
//   const id = req.params.id;
//   const { TenTaiKhoan, Matkhau, Email, LoaiTaiKhoanID, HoTen, DiaChi, SoDienThoai } = req.body;

//   const getSql = 'SELECT * FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
//   db.query(getSql, [id], (err, rows) => {
//     if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
//     if (rows.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });

//     const current = rows[0];
//     const updateSql = `
//       UPDATE tbl_TaiKhoan
//       SET TenTaiKhoan = ?, Matkhau = ?, Email = ?, LoaiTaiKhoanID = ?, 
//           HoTen = ?, DiaChi = ?, SoDienThoai = ?
//       WHERE MaTaiKhoan = ?
//     `;
//     db.query(updateSql, [
//       TenTaiKhoan || current.TenTaiKhoan,
//       Matkhau || current.Matkhau,
//       Email || current.Email,
//       LoaiTaiKhoanID || current.LoaiTaiKhoanID,
//       HoTen || current.HoTen,
//       DiaChi || current.DiaChi,
//       SoDienThoai || current.SoDienThoai,
//       id
//     ], (err2) => {
//       if (err2) return res.status(500).json({ message: 'Lỗi cập nhật', error: err2 });
//       res.json({ message: '✅ Cập nhật tài khoản thành công' });
//     });
//   });
// };

// // 🟢 XOÁ TÀI KHOẢN
// exports.remove = (req, res) => {
//   const id = req.params.id;
//   const sql = 'DELETE FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
//   db.query(sql, [id], (err) => {
//     if (err) return res.status(500).json({ message: 'Lỗi xoá tài khoản', error: err });
//     res.json({ message: '🗑️ Xoá tài khoản thành công' });
//   });
// };

// // 🟢 ĐỔI MẬT KHẨU
// exports.changePassword = (req, res) => {
//   const { id } = req.params;
//   const { oldPassword, newPassword } = req.body;

//   const sql = 'SELECT * FROM tbl_TaiKhoan WHERE MaTaiKhoan = ? AND Matkhau = ?';
//   db.query(sql, [id, oldPassword], (err, rows) => {
//     if (err) return res.status(500).json({ message: 'Lỗi kiểm tra mật khẩu', error: err });
//     if (rows.length === 0) return res.status(400).json({ message: 'Mật khẩu cũ không đúng' });

//     const updateSql = 'UPDATE tbl_TaiKhoan SET Matkhau = ? WHERE MaTaiKhoan = ?';
//     db.query(updateSql, [newPassword, id], (err2) => {
//       if (err2) return res.status(500).json({ message: 'Lỗi cập nhật mật khẩu', error: err2 });
//       res.json({ message: '🔒 Đổi mật khẩu thành công' });
//     });
//   });
// };


//BẢNH TÍCH XU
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
      SoDienThoai,
      IFNULL(TichXu, 0) AS tichXu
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
      SoDienThoai,
      IFNULL(TichXu, 0) AS tichXu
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

  const checkSql = 'SELECT * FROM tbl_TaiKhoan WHERE TenTaiKhoan = ? OR Email = ?';
  db.query(checkSql, [TenTaiKhoan, Email], (err, existing) => {
    if (err) return res.status(500).json({ message: 'Lỗi kiểm tra tài khoản', error: err });
    if (existing.length > 0) return res.status(409).json({ message: 'Tên tài khoản hoặc email đã tồn tại' });

    const insertSql = `
      INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email, HoTen, DiaChi, SoDienThoai, TichXu)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0)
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
          soDienThoai: SoDienThoai,
          tichXu: 0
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
      MaTaiKhoan, TenTaiKhoan, Email, LoaiTaiKhoanID, HoTen, DiaChi, SoDienThoai, IFNULL(TichXu,0) AS tichXu,
      BiKhoaThanhToan, NgayMoKhoa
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
        loaiTaiKhoan: u.LoaiTaiKhoanID,
        name: u.HoTen,
        diaChi: u.DiaChi,
        soDienThoai: u.SoDienThoai,
        tichXu: u.tichXu,
        biKhoaThanhToan: u.BiKhoaThanhToan,
        ngayMoKhoa: u.NgayMoKhoa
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

// 🟣 XEM SỐ XU HIỆN CÓ
exports.getPoints = (req, res) => {
  const id = req.params.id;
  const sql = 'SELECT IFNULL(TichXu, 0) AS tichXu FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Lỗi lấy số xu', error: err });
    if (rows.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });
    res.json({ tichXu: rows[0].tichXu });
  });
};

// 🟣 CỘNG XU SAU KHI MUA HÀNG
exports.addPoints = (req, res) => {
  const id = req.params.id;
  const { tongTien } = req.body;
  const xuCong = Math.floor(tongTien / 100000); // 1 xu / 100k

  const sql = 'UPDATE tbl_TaiKhoan SET TichXu = IFNULL(TichXu,0) + ? WHERE MaTaiKhoan = ?';
  db.query(sql, [xuCong, id], (err) => {
    if (err) return res.status(500).json({ message: 'Lỗi cộng xu', error: err });
    res.json({ message: `🎁 Đã cộng ${xuCong} xu cho tài khoản ${id}` });
  });
};

// 🟣 SỬ DỤNG XU GIẢM GIÁ
exports.usePoints = (req, res) => {
  const id = req.params.id;
  const { xuSuDung } = req.body;

  const sql = 'SELECT TichXu FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?';
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
    if (rows.length === 0) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });

    const current = rows[0].TichXu || 0;
    if (current < xuSuDung) return res.status(400).json({ message: 'Không đủ xu để sử dụng' });

    const updateSql = 'UPDATE tbl_TaiKhoan SET TichXu = TichXu - ? WHERE MaTaiKhoan = ?';
    db.query(updateSql, [xuSuDung, id], (err2) => {
      if (err2) return res.status(500).json({ message: 'Lỗi trừ xu', error: err2 });
      res.json({ message: `💸 Đã sử dụng ${xuSuDung} xu thành công!` });
    });
  });
};

// 🟠 GHI NHẬN HỦY ĐƠN + KHÓA COD SAU 3 LẦN
exports.huyDon = (req, res) => {
  const { id } = req.params;

  const sql1 = `
    UPDATE tbl_TaiKhoan
    SET SoLanHuyDon = IFNULL(SoLanHuyDon, 0) + 1
    WHERE MaTaiKhoan = ?
  `;
  db.query(sql1, [id], (err) => {
    if (err) return res.status(500).json({ message: "Lỗi cập nhật hủy đơn" });

    db.query(`SELECT SoLanHuyDon, BiKhoaThanhToan FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?`, [id], (err2, rows) => {
      if (err2) return res.status(500).json({ message: "Lỗi lấy dữ liệu tài khoản" });
      const user = rows[0];

      if (user.SoLanHuyDon >= 3 && user.BiKhoaThanhToan === 0) {
        const ngayMoKhoa = new Date();
        ngayMoKhoa.setDate(ngayMoKhoa.getDate() + 90);

        const sql2 = `
          UPDATE tbl_TaiKhoan
          SET BiKhoaThanhToan = 1, NgayMoKhoa = ?, SoLanHuyDon = 0
          WHERE MaTaiKhoan = ?
        `;
        db.query(sql2, [ngayMoKhoa, id], (err3) => {
          if (err3) return res.status(500).json({ message: "Lỗi khóa COD" });
          return res.json({ message: "⚠️ Tài khoản bị khóa thanh toán COD trong 90 ngày" });
        });
      } else {
        res.json({ message: "Đã ghi nhận hủy đơn" });
      }
    });
  });
};

// 🟢 KIỂM TRA / TỰ MỞ KHÓA COD SAU 90 NGÀY
exports.checkAndUnlockCOD = (req, res) => {
  const { id } = req.params;

  const sql = `SELECT BiKhoaThanhToan, NgayMoKhoa FROM tbl_TaiKhoan WHERE MaTaiKhoan = ?`;
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ message: "Lỗi kiểm tra COD" });

    const user = rows[0];
    if (user.BiKhoaThanhToan && new Date(user.NgayMoKhoa) <= new Date()) {
      db.query(
        `UPDATE tbl_TaiKhoan SET BiKhoaThanhToan = 0, NgayMoKhoa = NULL WHERE MaTaiKhoan = ?`,
        [id],
        () => res.json({ message: "✅ COD đã được mở khóa" })
      );
    } else {
      res.json({ message: "COD vẫn đang bị khóa hoặc chưa đến ngày mở" });
    }
  });
};
