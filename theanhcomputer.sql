-- Tạo database
CREATE DATABASE IF NOT EXISTS TheAnhComputer;
USE TheAnhComputer;

-- Bảng Khách hàng
CREATE TABLE tbl_KhachHang (
    MaKhachHang INT AUTO_INCREMENT PRIMARY KEY,
    TenKhachHang VARCHAR(50) NOT NULL,
    GioiTinh VARCHAR(10),
    DiaChi VARCHAR(100),
    SoDienThoai VARCHAR(20)
);

-- Bảng Sản phẩm
-- Bảng Sản phẩm (có hình ảnh)
CREATE TABLE tbl_SanPham (
    MaSanPham INT AUTO_INCREMENT PRIMARY KEY,
    TenSanPham VARCHAR(50) NOT NULL,
    DonGia DECIMAL(18,2) NOT NULL,
    SoLuong INT NOT NULL,
    HinhAnh VARCHAR(255) -- link hoặc đường dẫn ảnh sản phẩm
);


-- Bảng Hóa đơn
CREATE TABLE tbl_HoaDon (
    MaHoaDon INT AUTO_INCREMENT PRIMARY KEY,
    NgayLap DATETIME NOT NULL,
    MaKhachHang INT,
    FOREIGN KEY (MaKhachHang) REFERENCES tbl_KhachHang(MaKhachHang)
);

-- Bảng Chi tiết hóa đơn
CREATE TABLE tbl_CTHoaDon (
    MaHoaDon INT,
    MaSanPham INT,
    SoLuong INT NOT NULL,
    PRIMARY KEY (MaHoaDon, MaSanPham),
    FOREIGN KEY (MaHoaDon) REFERENCES tbl_HoaDon(MaHoaDon),
    FOREIGN KEY (MaSanPham) REFERENCES tbl_SanPham(MaSanPham)
);

-- ===========================
-- Thủ tục thêm khách hàng
-- ===========================
DELIMITER $$

CREATE PROCEDURE Proc_themkh (
    IN p_TenKhachHang VARCHAR(50),
    IN p_GioiTinh VARCHAR(10),
    IN p_DiaChi VARCHAR(100),
    IN p_SoDienThoai VARCHAR(20)
)
BEGIN
    INSERT INTO tbl_KhachHang (TenKhachHang, GioiTinh, DiaChi, SoDienThoai)
    VALUES (p_TenKhachHang, p_GioiTinh, p_DiaChi, p_SoDienThoai);

    SELECT LAST_INSERT_ID() AS NewMaKhachHang;
END$$

DELIMITER ;

-- ===========================
-- Thủ tục phân trang khách hàng
-- ===========================
DELIMITER $$

CREATE PROCEDURE Proc_KhachHang (
    IN p_page_index INT,
    IN p_page_size INT,
    IN p_ten_khach VARCHAR(50),
    IN p_dia_chi VARCHAR(100)
)
BEGIN
    DECLARE v_offset INT;

    SET v_offset = (p_page_index - 1) * p_page_size;

    -- Trả về dữ liệu phân trang
    SELECT *
    FROM tbl_KhachHang
    WHERE (p_ten_khach = '' OR TenKhachHang LIKE CONCAT('%', p_ten_khach, '%'))
      AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'))
    LIMIT p_page_size OFFSET v_offset;

    -- Tổng số bản ghi
    SELECT COUNT(*) AS TotalRecord
    FROM tbl_KhachHang
    WHERE (p_ten_khach = '' OR TenKhachHang LIKE CONCAT('%', p_ten_khach, '%'))
      AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'));
END$$

DELIMITER ;


-- ===========================
-- Thủ tục thêm hóa đơn + chi tiết
-- ===========================
DELIMITER $$

CREATE PROCEDURE Proc_themhd (
    IN p_MaKhachHang INT,
    IN p_NgayLap DATETIME
)
BEGIN
    INSERT INTO tbl_HoaDon (MaKhachHang, NgayLap)
    VALUES (p_MaKhachHang, p_NgayLap);

    SELECT LAST_INSERT_ID() AS NewMaHoaDon;
END$$

DELIMITER ;
