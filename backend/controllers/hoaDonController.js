const db = require('../models/db');

// 1. Lấy tất cả hóa đơn
exports.getAllHoaDon = (req, res) => {
  db.query('SELECT * FROM tbl_HoaDon ORDER BY MaHoaDon DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// 2. Lấy hóa đơn theo ID
exports.getHoaDonById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM tbl_HoaDon WHERE MaHoaDon = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Không tìm thấy hóa đơn' });
    res.json(results[0]);
  });
};

// 3. Lấy danh sách hóa đơn theo UserId
// controllers/hoaDonController.js
exports.getHoaDonByUser = (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    return res.status(400).json({ message: "Thiếu userId" });
  }

  const sql = `
    SELECT 
      h.MaHoaDon,
      h.TenKhachHang,
      h.SoDienThoai,
      h.TongGia,
      h.DiaChi,
      h.HinhThucThanhToan,
      h.TrangThai,
      h.NgayTao,
      c.MaSanPham,
      c.SoLuong,
      c.TongGia AS GiaSanPham,
      p.TenSanPham,
      p.HinhAnh
    FROM tbl_HoaDon h
    LEFT JOIN tbl_ChiTietHoaDon c ON h.MaHoaDon = c.MaHoaDon
    LEFT JOIN tbl_SanPham p ON c.MaSanPham = p.MaSanPham
    WHERE h.UserId = ?
    ORDER BY h.MaHoaDon DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ SQL Error (getHoaDonByUser):", err.sqlMessage);
      return res.status(500).json({ error: err.message });
    }

    // Gom sản phẩm theo MaHoaDon
    const ordersMap = {};

    results.forEach(row => {
      if (!ordersMap[row.MaHoaDon]) {
        ordersMap[row.MaHoaDon] = {
          MaHoaDon: row.MaHoaDon,
          TenKhachHang: row.TenKhachHang,
          SoDienThoai: row.SoDienThoai,
          TongGia: row.TongGia,
          DiaChi: row.DiaChi,
          HinhThucThanhToan: row.HinhThucThanhToan,
          TrangThai: row.TrangThai,
          NgayTao: row.NgayTao,
          items: [],
        };
      }

      if (row.MaSanPham) {
        ordersMap[row.MaHoaDon].items.push({
          id: row.MaSanPham,
          name: row.TenSanPham,
          quantity: row.SoLuong,
          price: row.GiaSanPham,
          image: row.HinhAnh,
        });
      }
    });

    // Trả về mảng các hóa đơn
    res.json(Object.values(ordersMap));
  });
};


// 4. Lấy chi tiết hóa đơn (JOIN với tbl_ChiTietHoaDon)
exports.getOrderDetails = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM tbl_ChiTietHoaDon WHERE MaHoaDon = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// 5. Tạo hóa đơn mới
exports.createHoaDon = (req, res) => {
  const {
    TongGia,
    NgayTao = new Date(),
    NgayDuyet = null,
    TenKhachHang,
    GioiTinh,
    DiaChi,
    SoDienThoai,
    TrangThai = 0,
    UserId,
    HinhThucThanhToan = 'cod',
    DaThanhToan = 0
  } = req.body;

  const sql = `
    INSERT INTO tbl_HoaDon 
    (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [
      TongGia,
      NgayTao,
      NgayDuyet,
      TenKhachHang,
      GioiTinh,
      DiaChi,
      SoDienThoai,
      TrangThai,
      UserId,
      HinhThucThanhToan,
      DaThanhToan
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ message: 'Tạo hóa đơn thành công', MaHoaDon: result.insertId });
    }
  );
};

// 6. Cập nhật toàn bộ hóa đơn
exports.updateHoaDon = (req, res) => {
  const { id } = req.params;
  const {
    TongGia,
    NgayTao,
    NgayDuyet,
    TenKhachHang,
    GioiTinh,
    DiaChi,
    SoDienThoai,
    TrangThai,
    HinhThucThanhToan,
    DaThanhToan
  } = req.body;

  const sql = `
    UPDATE tbl_HoaDon 
    SET TongGia=?, NgayTao=?, NgayDuyet=?, TenKhachHang=?, GioiTinh=?, DiaChi=?, SoDienThoai=?, TrangThai=?, HinhThucThanhToan=?, DaThanhToan=?
    WHERE MaHoaDon = ?`;

  db.query(
    sql,
    [
      TongGia,
      NgayTao,
      NgayDuyet,
      TenKhachHang,
      GioiTinh,
      DiaChi,
      SoDienThoai,
      TrangThai,
      HinhThucThanhToan,
      DaThanhToan,
      id,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cập nhật hóa đơn thành công' });
    }
  );
};

// 7. Cập nhật trạng thái giao hàng (TrangThai)
exports.updateTrangThai = (req, res) => {
  const { id } = req.params;
  const { TrangThai } = req.body;

  db.query(
    `UPDATE tbl_HoaDon SET TrangThai = ? WHERE MaHoaDon = ?`,
    [TrangThai, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cập nhật trạng thái thành công' });
    }
  );
};


// 8. Cập nhật trạng thái thanh toán
exports.updatePayment = (req, res) => {
  const { id } = req.params;
  const { DaThanhToan } = req.body;

  db.query(
    'UPDATE tbl_HoaDon SET DaThanhToan = ? WHERE MaHoaDon = ?',
    [DaThanhToan, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cập nhật trạng thái thanh toán thành công' });
    }
  );
};

// 9. Xoá đơn hàng
exports.deleteHoaDon = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tbl_HoaDon WHERE MaHoaDon = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Xóa hóa đơn thành công' });
  });
};

//mua hàng mới đánh giá
// controllers/hoaDonController.js
exports.checkUserHasPurchased = (req, res) => {
  const { userId, sanPhamId } = req.query;

  if (!userId || !sanPhamId) {
    return res.status(400).json({ message: "Thiếu userId hoặc sanPhamId" });
  }

  const sql = `
    SELECT COUNT(*) AS total
    FROM tbl_ChiTietHoaDon c
    JOIN tbl_HoaDon h ON c.MaHoaDon = h.MaHoaDon
    WHERE h.UserId = ? AND c.MaSanPham = ?
  `;

  db.query(sql, [userId, sanPhamId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    const daMua = results[0].total > 0;
    res.json({ daMua });
  });
};

//
// Lấy tất cả sản phẩm đã mua của user
exports.getPurchasedProducts = (req, res) => {
  const userId = req.params.userId;

  const sql = `
  SELECT DISTINCT 
    sp.MaSanPham AS id, 
    sp.TenSanPham AS name, 
    sp.HinhAnh AS image, 
    sp.Gia AS price,
    CASE WHEN dg.SanPhamID IS NOT NULL THEN 1 ELSE 0 END AS alreadyReviewed
  FROM tbl_HoaDon hd
  JOIN tbl_ChiTietHoaDon ct ON hd.MaHoaDon = ct.MaHoaDon
  JOIN tbl_SanPham sp ON ct.MaSanPham = sp.MaSanPham
  LEFT JOIN DanhGia dg ON dg.UserID = hd.UserId AND dg.SanPhamID = sp.MaSanPham
  WHERE hd.UserId = ? AND hd.TrangThai = 1
`;


  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("❌ Lỗi truy vấn getPurchasedProducts:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};



//
// Lấy sản phẩm đã mua theo MaHoaDon
exports.getProductsByOrder = (req, res) => {
  const { id } = req.params; // id = MaHoaDon

  const sql = `
    SELECT 
      c.MaSanPham, 
      c.SoLuong, 
      c.TongGia, 
      p.TenSanPham, 
      p.HinhAnh
    FROM tbl_ChiTietHoaDon c
    JOIN tbl_SanPham p ON c.MaSanPham = p.MaSanPham
    WHERE c.MaHoaDon = ?;
  `; // ✅ cũng phải đóng chuỗi SQL tại đây

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("❌ SQL Error (getProductsByOrder):", err.sqlMessage);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};
