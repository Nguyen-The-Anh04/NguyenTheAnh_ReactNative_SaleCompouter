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

module.exports = {
  getSanPhamBanChay,
  getDoanhThuTheoThang,
};
