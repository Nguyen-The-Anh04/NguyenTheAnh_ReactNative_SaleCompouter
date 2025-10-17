const db = require("../models/db");

// 📊 Top sản phẩm bán chạy
const getSanPhamBanChay = (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 5;

  const sql = `
    SELECT 
      sp.MaSanPham,
      sp.TenSanPham,
      SUM(ct.SoLuong) AS TongSoLuong,
      SUM(ct.TongGia) AS DoanhThu
    FROM tbl_chitiethoadon ct
    JOIN tbl_sanpham sp ON sp.MaSanPham = ct.MaSanPham
    JOIN tbl_hoadon hd ON hd.MaHoaDon = ct.MaHoaDon
    WHERE hd.TrangThai = 'Đã thanh toán'
    GROUP BY sp.MaSanPham, sp.TenSanPham
    ORDER BY TongSoLuong DESC
    LIMIT ?
  `;

  db.query(sql, [limit], (err, results) => {
    if (err) {
      console.error("❌ Lỗi SQL ThongKeSanPhamBanChay:", err);
      return res.status(500).json({ message: "Lỗi server", error: err });
    }
    res.json(results);
  });
};

// 📊 Doanh thu theo tháng
const getDoanhThuTheoThang = (req, res) => {
  const year = parseInt(req.query.year, 10) || new Date().getFullYear();

  const sql = `
    SELECT 
      MONTH(hd.NgayTao) AS Thang,
      SUM(ct.TongGia) AS DoanhThu
    FROM tbl_hoadon hd
    JOIN tbl_chitiethoadon ct ON hd.MaHoaDon = ct.MaHoaDon
    WHERE hd.TrangThai = 'Đã thanh toán'
      AND YEAR(hd.NgayTao) = ?
    GROUP BY MONTH(hd.NgayTao)
    ORDER BY Thang
  `;

  db.query(sql, [year], (err, results) => {
    if (err) {
      console.error("❌ Lỗi SQL ThongKeDoanhThuTheoThang:", err);
      return res.status(500).json({ message: "Lỗi server", error: err });
    }
    res.json(results);
  });
};


//theo ngày
// 📊 Doanh thu theo ngày
const getDoanhThuTheoNgay = (req, res) => {
  const date = req.query.date;

  if (!date) {
    return res.status(400).json({ message: "Thiếu tham số ngày (date=YYYY-MM-DD)" });
  }

  const sql = `
    SELECT 
        DATE(hd.NgayTao) AS Ngay,
        SUM(COALESCE(ct.TongGia, ct.SoLuong * sp.Gia)) AS DoanhThu
    FROM tbl_hoadon hd
    JOIN tbl_chitiethoadon ct ON hd.MaHoaDon = ct.MaHoaDon
    JOIN tbl_sanpham sp ON sp.MaSanPham = ct.MaSanPham
    WHERE DATE(hd.NgayTao) = ?
      AND hd.TrangThai = 'Đã thanh toán'
    GROUP BY DATE(hd.NgayTao)
    ORDER BY Ngay;
  `;

  db.query(sql, [date], (err, results) => {
    if (err) {
      console.error("❌ Lỗi SQL ThongKeDoanhThuTheoNgay:", err);
      return res.status(500).json({ message: "Lỗi server", error: err });
    }

    // Nếu không có đơn nào => trả về 0
    if (results.length === 0) {
      return res.json([{ Ngay: date, DoanhThu: 0 }]);
    }

    res.json(results);
  });
};


module.exports = {
  getSanPhamBanChay,
  getDoanhThuTheoThang,
  getDoanhThuTheoNgay, // thêm dòng này
};
