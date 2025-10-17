CREATE DATABASE MAYTINH_NGUYENTHEANH2
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE MAYTINH_NGUYENTHEANH2;
SELECT * FROM tbl_hoadon WHERE TrangThai = 'Đã thanh toán';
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
LIMIT 5;


SELECT * FROM tbl_SanPham WHERE TenSanPham LIKE '%laptop%';

CREATE TABLE Images (
    ImageID INT AUTO_INCREMENT PRIMARY KEY,
    FileName VARCHAR(255) NOT NULL,
    FilePath VARCHAR(255) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



DELIMITER $$

CREATE PROCEDURE AddImage (
    IN FileName VARCHAR(255),
    IN FilePath VARCHAR(255)
)
BEGIN
    INSERT INTO Images (FileName, FilePath)
    VALUES (FileName, FilePath);
END$$

DELIMITER ;

-- Ví dụ thêm một bản ghi mới 
INSERT INTO Images (ImageID, FileName, FilePath)
VALUES (
  1,
  'Acer_Gaming_Nitro_5_AN515-44-R9JM.jpg',
  'D:\\NĂM 3\\ĐỒ ÁN 3\\Do an 3 real\\FE COMPUTER\\FE\\FE\\img\\LAPTOP'
);

CREATE TABLE tbl_Slide (
    MaAnh INT AUTO_INCREMENT PRIMARY KEY,
    TieuDe VARCHAR(250),
    TieuDe1 VARCHAR(250),
    TieuDe2 VARCHAR(250),
    MoTa1 VARCHAR(250),
    MoTa2 VARCHAR(250),
    MoTa3 VARCHAR(250),
    MoTa4 VARCHAR(250),
    HinhAnh TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


--
INSERT INTO tbl_Slide (TieuDe, TieuDe1, TieuDe2, MoTa1, MoTa2, MoTa3, MoTa4, HinhAnh)
VALUES
(NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'img/LAPTOP/Acer_Gaming_Nitro_5_AN515-44-R9JM.jpg'),
(NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'img/LAPTOP/Acer_Swift_3_SF313-53-518Y.png'),
(NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg'),
(NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'img/LAPTOP/Asus_D409DA-EK152T.jpeg'),
(NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'img/LAPTOP/Asus_Gaming_ROG_Strix_G713QM-K4113T.jpg')


-- Bảng Chi Tiết Hóa Đơn
	CREATE TABLE tbl_ChiTietHoaDon (
		MaChiTietHoaDon INT AUTO_INCREMENT PRIMARY KEY,
		MaHoaDon INT,
		MaSanPham INT, 
		SoLuong INT,
		TongGia INT,
		CONSTRAINT FK_MaHoaDon_ChiTietHoaDon FOREIGN KEY (MaHoaDon) REFERENCES tbl_HoaDon(MaHoaDon),
		CONSTRAINT FK_MaSanPham_ChiTietHoaDon FOREIGN KEY (MaSanPham) REFERENCES tbl_SanPham(MaSanPham)
	) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



-- Bảng Hóa Đơn
CREATE TABLE tbl_HoaDon (
    MaHoaDon INT AUTO_INCREMENT PRIMARY KEY,
    TongGia INT,
    NgayTao DATETIME,
    NgayDuyet DATETIME,
    TenKhachHang VARCHAR(50) NOT NULL,
    GioiTinh TINYINT(1),   -- 0: Nữ, 1: Nam
    DiaChi VARCHAR(250),
    SoDienThoai VARCHAR(10),
    TrangThai TINYINT(1)   -- 0: chưa duyệt, 1: đã duyệt
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
ALTER TABLE tbl_HoaDon
ADD COLUMN UserId INT,
ADD COLUMN HinhThucThanhToan VARCHAR(10) DEFAULT 'cod',
ADD COLUMN DaThanhToan TINYINT(1) DEFAULT 0,
MODIFY COLUMN TrangThai TINYINT(1) DEFAULT 0;

--
INSERT INTO tbl_HoaDon (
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
) VALUES (
  35000000,                                  -- TongGia
  NOW(),                                     -- NgayTao
  NULL,                                      -- NgayDuyet
  'Nguyen Van Anh',                            -- TenKhachHang
  1,                                         -- GioiTinh (1 = Nam)
  '123 Đường ABC, Quận 1, TP.HCM',           -- DiaChi
  '0987654321',                              -- SoDienThoai
  0,                                         -- TrangThai (0 = chưa duyệt)
  2,                                         -- UserId (ví dụ là id user = 2)
  'momo',                                    -- HinhThucThanhToan ('momo' hoặc 'cod')
  1                                          -- DaThanhToan (1 = đã thanh toán)
);


INSERT INTO tbl_HoaDon (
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
) VALUES
  (
    2500000,                                  -- TongGia
    NOW(),                                     -- NgayTao
    NULL,                                      -- NgayDuyet
    'Tran Thi Hoa',                            -- TenKhachHang
    0,                                         -- GioiTinh (0 = Nữ)
    '45 Lê Thị Hồng, Quận Tân Bình, TP.HCM',  -- DiaChi
    '0901234567',                              -- SoDienThoai
    0,                                         -- TrangThai (0 = chưa duyệt)
    3,                                         -- UserId
    'momo',                                    -- HinhThucThanhToan
    0                                          -- DaThanhToan (0 = chưa thanh toán)
  ),
  (
    42000000,                                  -- TongGia
    NOW(),                                     -- NgayTao
    NULL,                                      -- NgayDuyet
    'Le Van Binh',                             -- TenKhachHang
    1,                                         -- GioiTinh (1 = Nam)
    '12 Le Duc Tho, Quan 1, Ha Noi',           -- DiaChi
    '0933335555',                              -- SoDienThoai
    0,                                         -- TrangThai
    4,                                         -- UserId
    'cod',                                      -- HinhThucThanhToan
    0                                          -- DaThanhToan
  ),
  (
    1500000,                                  -- TongGia
    NOW(),                                     -- NgayTao
    NULL,                                      -- NgayDuyet
    'Pham Thi Yen',                             -- TenKhachHang
    0,                                         -- GioiTinh
    '29 Nguyen Hue, District 1, Da Nang',       -- DiaChi
    '0844447777',                              -- SoDienThoai
    0,                                         -- TrangThai
    5,                                         -- UserId
    'momo',                                    -- HinhThucThanhToan
    1                                          -- DaThanhToan
  ),
  (
    78000000,                                  -- TongGia
    NOW(),                                     -- NgayTao
    NULL,                                      -- NgayDuyet
    'Ngo Thi Mai',                              -- TenKhachHang
    0,                                         -- GioiTinh
    '88 Tran Phu, Nha Trang',                   -- DiaChi
    '0911122334',                              -- SoDienThoai
    1,                                         -- TrangThai (1 = đã duyệt)
    7,                                         -- UserId
    'cod',                                      -- HinhThucThanhToan
    1                                          -- DaThanhToan
  ),
  (
    3100000,                                  -- TongGia
    NOW(),                                     -- NgayTao
    NULL,                                      -- NgayDuyet
    'Dang Van Cuong',                          -- TenKhachHang
    1,                                         -- GioiTinh
    '56 Phan Dang Linh, District 3, Ho Chi Minh City', -- DiaChi
    '0955666777',                              -- SoDienThoai
    0,                                         -- TrangThai
    2,                                         -- UserId
    'momo',                                    -- HinhThucThanhToan
    0                                          -- DaThanhToan
  );

-- Tháng 1
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (12000000, '2025-01-15 10:20:00', NULL, 'Nguyen Huy Hoang', 1, 'Hà Nội', '0911111111', 0, 2, 'momo', 1);

-- INSERT hoá đơn cho các tháng 1..8 năm 2025
-- Mỗi block: INSERT hoá đơn => lấy LAST_INSERT_ID() => INSERT chi tiết hoá đơn

-- Tháng 1 (sử dụng sp MaSanPham = 7, Gia ~ 25,000,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (25000000, '2025-01-15 10:20:00', NULL, 'Nguyen Van Anh', 1, 'Hà Nội', '0911111111', 1, 2, 'momo', 1);
SET @hd1 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd1, 7, 1, 25000000);

-- Tháng 2 (MaSanPham = 8, Gia ~ 26,900,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (26900000, '2025-02-10 08:30:00', NULL, 'Tran Thi Binh', 0, 'Đà Nẵng', '0922222222', 0, 3, 'cod', 0);
SET @hd2 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd2, 8, 1, 26900000);

-- Tháng 3 (MaSanPham = 9, Gia ~ 23,000,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (23000000, '2025-03-22 19:10:00', NULL, 'Le Van Cuong', 1, 'TP.HCM', '0933333333', 1, 4, 'momo', 1);
SET @hd3 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd3, 9, 1, 23000000);

-- Tháng 4 (MaSanPham = 11, Gia ~ 23,500,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (23500000, '2025-04-05 15:45:00', NULL, 'Pham Thi Duyen', 0, 'Hải Phòng', '0944444444', 0, 5, 'cod', 1);
SET @hd4 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd4, 11, 1, 23500000);

-- Tháng 5 (MaSanPham = 12, Gia ~ 24,500,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (24500000, '2025-05-18 09:25:00', NULL, 'Ngo Van Em', 1, 'Cần Thơ', '0955555555', 0, 6, 'momo', 0);
SET @hd5 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd5, 12, 1, 24500000);

-- Tháng 6 (MaSanPham = 3, Gia ~ 22,000,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (22000000, '2025-06-12 11:40:00', NULL, 'Hoang Thi Hoa', 0, 'Huế', '0966666666', 1, 7, 'cod', 1);
SET @hd6 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd6, 3, 1, 22000000);

-- Tháng 7 (MaSanPham = 1, Gia ~ 100,000,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (100000000, '2025-07-27 14:05:00', NULL, 'Bui Van Giang', 1, 'Quảng Ninh', '0977777777', 0, 8, 'momo', 1);
SET @hd7 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd7, 1, 1, 100000000);

-- Tháng 8 (MaSanPham = 2, Gia ~ 20,000,000)
INSERT INTO tbl_HoaDon (TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai, UserId, HinhThucThanhToan, DaThanhToan)
VALUES (20000000, '2025-08-03 20:15:00', NULL, 'Do Thi Hong', 0, 'Bình Dương', '0988888888', 0, 9, 'cod', 0);
SET @hd8 = LAST_INSERT_ID();
INSERT INTO tbl_ChiTietHoaDon (MaHoaDon, MaSanPham, SoLuong, TongGia) VALUES (@hd8, 2, 1, 20000000);

SET SQL_SAFE_UPDATES = 0;
-- Cập nhật đúng UserId theo bảng tài khoản
UPDATE tbl_HoaDon SET UserId = 3 WHERE TenKhachHang = 'Nguyen Van Anh';
UPDATE tbl_HoaDon SET UserId = 4 WHERE TenKhachHang = 'Tran Thi Hoa';
UPDATE tbl_HoaDon SET UserId = 5 WHERE TenKhachHang = 'Le Van Binh';
UPDATE tbl_HoaDon SET UserId = 6 WHERE TenKhachHang = 'Pham Thi Yen';
UPDATE tbl_HoaDon SET UserId = 7 WHERE TenKhachHang = 'Ngo Thi Mai';
UPDATE tbl_HoaDon SET UserId = 3 WHERE TenKhachHang = 'Dang Van Cuong';
UPDATE tbl_HoaDon SET UserId = 5 WHERE TenKhachHang = 'Nguyen Huy Hoang';
UPDATE tbl_HoaDon SET UserId = 4 WHERE TenKhachHang = 'Tran Thi Binh';
UPDATE tbl_HoaDon SET UserId = 6 WHERE TenKhachHang = 'Le Van Cuong';
UPDATE tbl_HoaDon SET UserId = 7 WHERE TenKhachHang = 'Pham Thi Duyen';
UPDATE tbl_HoaDon SET UserId = 3 WHERE TenKhachHang = 'Ngo Van Em';
UPDATE tbl_HoaDon SET UserId = 5 WHERE TenKhachHang = 'Hoang Thi Hoa';
UPDATE tbl_HoaDon SET UserId = 4 WHERE TenKhachHang = 'Bui Van Giang';
UPDATE tbl_HoaDon SET UserId = 7 WHERE TenKhachHang = 'Do Thi Hong';
SET SQL_SAFE_UPDATES = 1;

-- Giả sử: 'Vũ Tuấn Phong' đăng nhập bằng tài khoản có MaTaiKhoan = 8
UPDATE tbl_HoaDon SET UserId = 8 WHERE TenKhachHang = 'Vũ Tuấn Phong';

-- 'Phạm Tuấn Hưng' có thể là user 9
UPDATE tbl_HoaDon SET UserId = 9 WHERE TenKhachHang = 'Phạm Tuấn Hưng';

-- 'Lê Phú Tâm' có thể là user 10
UPDATE tbl_HoaDon SET UserId = 10 WHERE TenKhachHang = 'Lê Phú Tâm';


-- Bước 1: Xóa chi tiết hóa đơn trước
DELETE FROM tbl_ChiTietHoaDon
WHERE MaHoaDon BETWEEN 1 AND 54;

-- Bước 2: Sau đó xóa hóa đơn
DELETE FROM tbl_HoaDon
WHERE MaHoaDon BETWEEN 1 AND 54;

DELETE FROM ChiTietTaiKhoan
WHERE MaTaiKhoan BETWEEN 3 AND 8;

DELETE FROM tbl_TaiKhoan
WHERE MaTaiKhoan BETWEEN 3 AND 8;

DELETE FROM ChiTietTaiKhoan
WHERE MaTaiKhoan =9;

DELETE FROM tbl_TaiKhoan
WHERE MaTaiKhoan =9;

-- Bảng Sản Phẩm
CREATE TABLE tbl_SanPham (
    MaSanPham INT AUTO_INCREMENT PRIMARY KEY,
    TenSanPham VARCHAR(50),
    MaLoaiHang INT NOT NULL,
    SoLuong INT NOT NULL,
    MoTa VARCHAR(100) NOT NULL,
    TrangThai TINYINT(1),
    HinhAnh VARCHAR(350)  -- Cột mới để lưu link hình ảnh hoặc tên file
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
ALTER TABLE tbl_SanPham
MODIFY COLUMN MoTa VARCHAR(255) NOT NULL;
ALTER TABLE tbl_SanPham MODIFY COLUMN HinhAnh VARCHAR(500);

ALTER TABLE tbl_SanPham
ADD COLUMN DaBan INT NOT NULL DEFAULT 0 AFTER SoLuong;

SHOW COLUMNS FROM tbl_SanPham;

select * from tbl_SanPham


ALTER TABLE tbl_SanPham
ADD Gia DECIMAL(18, 2) NULL;

-- tạo bảng loại hàng 
CREATE TABLE tbl_LoaiHang (
    MaLoaiHang char(10) PRIMARY KEY not null,
    TenLoaiHang VARCHAR(50) not null
);
ALTER TABLE tbl_LoaiHang
ADD HinhAnh VARCHAR(255) NULL;

-- Tắt safe update cho session hiện tại
SET SQL_SAFE_UPDATES = 0;

-- Thực hiện UPDATE
UPDATE tbl_LoaiHang
SET HinhAnh = '/img/LAPTOP/Asus_D409DA-EK152T.jpeg'
WHERE TenLoaiHang LIKE 'Laptop';

UPDATE tbl_LoaiHang
SET HinhAnh = '/img/mouse/maytinh1.jpg'
WHERE TenLoaiHang LIKE 'Chuột';

UPDATE tbl_LoaiHang
SET HinhAnh = '/img/Maytinh/maytinh2.jpg'
WHERE TenLoaiHang LIKE 'Bàn phím';

-- Bật lại safe update (tùy chọn)
SET SQL_SAFE_UPDATES = 1;

INSERT INTO tbl_LoaiHang (MaLoaiHang, TenLoaiHang) VALUES
('LH01', 'Laptop'),
('LH02', 'Chuột'),
('LH03', 'Bàn phím'),
('LH04', 'Laptop'),
('LH05', 'Chuột'),
('LH06', 'Bàn phím'),
('LH07', 'Laptop'),
('LH08', 'Chuột'),
('LH09', 'Bàn phím');

-- Tạo bảng LoaiTaiKhoan để lưu danh sách loại tài khoản
CREATE TABLE LoaiTaiKhoan (
    LoaiTaiKhoanID int PRIMARY KEY,
    TenLoaiTaiKhoan varchar(50)
);
INSERT INTO Loaitaikhoan (LoaiTaiKhoanID, TenLoaiTaiKhoan) VALUES
(1, 'Admin'),
(2, 'User');

-- Tạo bảng tbl_TaiKhoan với khóa ngoại trỏ đến LoaiTaiKhoan
CREATE TABLE tbl_TaiKhoan (
    MaTaiKhoan int PRIMARY KEY,
    LoaiTaiKhoanID int, -- Khóa ngoại trỏ đến LoaiTaiKhoan
    TenTaiKhoan varchar(50),
    Matkhau varchar(50),
    Email varchar(50),  
    FOREIGN KEY (LoaiTaiKhoanID) REFERENCES LoaiTaiKhoan (LoaiTaiKhoanID)
);
CREATE TABLE IF NOT EXISTS tbl_TaiKhoan (
    MaTaiKhoan INT NOT NULL AUTO_INCREMENT,
    LoaiTaiKhoanID INT,
    TenTaiKhoan VARCHAR(50),
    Matkhau VARCHAR(50),
    Email VARCHAR(50),
    PRIMARY KEY (MaTaiKhoan),
    FOREIGN KEY (LoaiTaiKhoanID) REFERENCES LoaiTaiKhoan(LoaiTaiKhoanID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
---------------------------------------------------------------------------------------
DROP TABLE IF EXISTS ChiTietTaiKhoan;
DROP TABLE IF EXISTS tbl_TaiKhoan;
DROP TABLE IF EXISTS LoaiTaiKhoan;

-- GIỜ DÙNG DỮ LIỆU NÀY------------------------------------------------------
-- Tạo bảng LoaiTaiKhoan
CREATE TABLE IF NOT EXISTS LoaiTaiKhoan (
    LoaiTaiKhoanID INT PRIMARY KEY,
    TenLoaiTaiKhoan VARCHAR(50)
);

INSERT INTO LoaiTaiKhoan (LoaiTaiKhoanID, TenLoaiTaiKhoan) VALUES
(1, 'Admin'),
(2, 'User');
SELECT * FROM tbl_TaiKhoan;

-- Tạo bảng tbl_TaiKhoan với AUTO_INCREMENT
CREATE TABLE IF NOT EXISTS tbl_TaiKhoan (
    MaTaiKhoan INT NOT NULL AUTO_INCREMENT,
    LoaiTaiKhoanID INT,
    TenTaiKhoan VARCHAR(50),
    Matkhau VARCHAR(50),
    Email VARCHAR(50),
    PRIMARY KEY (MaTaiKhoan),
    FOREIGN KEY (LoaiTaiKhoanID) REFERENCES LoaiTaiKhoan(LoaiTaiKhoanID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tạo bảng ChiTietTaiKhoan
CREATE TABLE IF NOT EXISTS ChiTietTaiKhoan (
    MaChiTietTaiKhoan INT NOT NULL AUTO_INCREMENT,
    MaTaiKhoan INT,
    HoTen VARCHAR(100),
    DiaChi VARCHAR(200),
    SoDienThoai VARCHAR(20),
    PRIMARY KEY (MaChiTietTaiKhoan),
    FOREIGN KEY (MaTaiKhoan) REFERENCES tbl_TaiKhoan(MaTaiKhoan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Thêm dữ liệu thử nghiệm cho tbl_TaiKhoan
INSERT INTO tbl_TaiKhoan (LoaiTaiKhoanID, TenTaiKhoan, Matkhau, Email) VALUES
(1, 'admin', 'admin', 'duc56977@gmail.com'),
(1, 'user', 'user', 'duc26112@gmail.com');


-- Tạo bảng ChiTietTaiKhoan để lưu thông tin chi tiết về tài khoản
CREATE TABLE ChiTietTaiKhoan (
    MaChiTietTaiKhoan int PRIMARY KEY,
    MaTaiKhoan int, -- Khóa ngoại trỏ đến MaTaiKhoan trong tbl_TaiKhoan
    HoTen varchar(100),
    DiaChi varchar(200),
    SoDienThoai varchar(20),
    
    FOREIGN KEY (MaTaiKhoan) REFERENCES tbl_TaiKhoan (MaTaiKhoan)
);


--
INSERT INTO tbl_TaiKhoan VALUES
('1','1','admin','admin','duc56977@gmail.com'),
('2','1','user','user','duc26112@gmail.com')


-- tạo bảng nhân viên 
CREATE TABLE tbl_NhanVien (
    MaNhanVien CHAR(10) NOT NULL PRIMARY KEY,
    TenNhanVien VARCHAR(50) NOT NULL,
    GioiTinh VARCHAR(10),
    DiaChi VARCHAR(100) NOT NULL,
    SoDienThoai VARCHAR(15) NOT NULL,
    Email CHAR(30) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



-- tạo bảng khách hàng 
CREATE TABLE tbl_KhachHang (
    MaKhachHang CHAR(10) NOT NULL PRIMARY KEY,
    TenKhachHang VARCHAR(50),
    GioiTinh VARCHAR(10) NOT NULL,
    DiaChi VARCHAR(100) NOT NULL,
    SoDienThoai VARCHAR(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Hình ảnh phụ
CREATE TABLE tbl_HinhAnhPhu (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    MaSanPham INT,
    DuongDan VARCHAR(255),
    FOREIGN KEY (MaSanPham) REFERENCES tbl_SanPham(MaSanPham)
);
-- dữ liệu ảnh phụ

SET SQL_SAFE_UPDATES = 0;
DELETE FROM tbl_HinhAnhPhu;
SET SQL_SAFE_UPDATES = 1;  -- (bật lại nếu muốn)
--
INSERT INTO tbl_HinhAnhPhu (MaSanPham, DuongDan) VALUES
(1, 'img/Maytinh/maytinh2.jpg'),
(1, 'img/Maytinh/maytinh3.jpg'),
(1, 'img/Maytinh/maytinh4.jpg'),
(2, 'img/Maytinh/maytinh1.jpg'),
(2, 'img/Maytinh/maytinh2.jpg'),
(7, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg'),
(7, 'img/LAPTOP/Asus_D409DA-EK152T.jpeg'),
(7, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg');
-- Thêm dữ liệu vào bảng sản phẩm 
-- Thêm dữ liệu vào bảng sản phẩm 

INSERT INTO tbl_HinhAnhPhu (MaSanPham, DuongDan) VALUES
(3, 'img/Maytinh/maytinh2.jpg'),
(3, 'img/Maytinh/maytinh3.jpg'),
(3, 'img/Maytinh/maytinh4.jpg'),
(4, 'img/Maytinh/maytinh1.jpg'),
(4, 'img/Maytinh/maytinh2.jpg'),
(4, 'img/Maytinh/maytinh3.jpg'),
(8, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg'),
(8, 'img/LAPTOP/Asus_D409DA-EK152T.jpeg');
-- Thêm dữ liệu vào bảng sản phẩm 

INSERT INTO tbl_SanPham (MaSanPham, TenSanPham, MaLoaiHang, SoLuong, MoTa, TrangThai, HinhAnh, Gia)
VALUES
    (1, 'Máy tính văn phòng', '1', 120, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh1.jpg', 100000000),
    (2, 'Máy tính gaming ', '1', 50, 'Máy tính dành cho game thủ', 0, 'img/Maytinh/maytinh3.jpg', 20000000),
    (3, 'Máy tính ACERS', '1', 100, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh2.jpg', 22000000),
    (4, 'Máy tính ASUS', '1', 120, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh4.jpg', 30000000),
    (5, 'Máy tính STREAMER', '1', 50, 'Máy tính dành cho game thủ', 0, 'img/Maytinh/maytinh3.jpg', 34000000),
    (6, 'Máy tính OFFICE', '1', 100, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh1.jpg', 23400000),
    (7, 'Laptop Acer', '2', 75, 'Điện thoại Iphone 15', 0, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg', 25000000),
    (8, 'Laptop Asus', '2', 120, 'Laptop dành cho đồ họa', 1, 'img/LAPTOP/Asus_D409DA-EK152T.jpeg', 26900000),
    (9, 'Laptop Gaming', '2', 120, 'Laptop dành cho đồ họa', 1, 'img/LAPTOP/Asus_Gaming_ROG_Strix_G713QM-K4113T.jpg', 23000000),
    (10, 'Laptop Acer_Grid', '2', 75, 'Điện thoại Iphone 15', 0, 'img/LAPTOP/Acer_Swift_SF314-57G-53T1.jpg', 23000000),
    (11, 'Laptop Asus_DE23', '2', 120, 'Laptop dành cho đồ họa', 1, 'img/LAPTOP/Asus_D409DA-EK152T.jpeg', 23500000),
    (12, 'Laptop Asus_Gaming', '2', 120, 'Laptop dành cho đồ họa', 1, 'img/LAPTOP/Asus_Gaming_ROG_Strix_G713QM-K4113T.jpg', 24500000);

INSERT INTO tbl_SanPham (MaSanPham, TenSanPham, MaLoaiHang, SoLuong, MoTa, TrangThai, HinhAnh, Gia)
VALUES
    (14, 'Máy tính văn phòng', '1', 120, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh1.jpg', 100000000),
    (15, 'Máy tính gaming ', '1', 50, 'Máy tính dành cho game thủ', 0, 'img/Maytinh/maytinh3.jpg', 20000000),
    (16, 'Máy tính ACERS', '1', 100, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh2.jpg', 22000000),
    (17, 'Máy tính ASUS', '1', 120, 'Máy tính dành cho dân văn phòng', 1, 'img/Maytinh/maytinh4.jpg', 30000000);
UPDATE tbl_SanPham
SET HinhAnh = 'img/LAPTOP/Asus_Gaming_ROG_Strix_G713QM-K4113T.jpg'
WHERE MaSanPham IN (14, 15);

SET SQL_SAFE_UPDATES = 0;
UPDATE tbl_SanPham
SET DaBan = 10
WHERE SoLuong = 120;

UPDATE tbl_SanPham
SET DaBan = 5
WHERE SoLuong = 50;

UPDATE tbl_SanPham
SET DaBan = 10
WHERE SoLuong = 100;

UPDATE tbl_SanPham
SET DaBan = 10
WHERE SoLuong = 120; -- nếu còn những bản ghi 120 chưa cập nhật

UPDATE tbl_SanPham
SET DaBan = 8
WHERE SoLuong = 75; 
SET SQL_SAFE_UPDATES = 1;

-- Thêm một bản ghi vào bảng tbl_HoaDon
INSERT INTO tbl_HoaDon (MaHoaDon, TongGia, NgayTao, NgayDuyet, TenKhachHang, GioiTinh, DiaChi, SoDienThoai, TrangThai)
VALUES
    (1, 1000, '2023-10-12', '2023-10-15', 'Manh Cuong', 0, 'Sai Gon', '1234567890', 1);

-- Thêm một bản ghi vào bảng tbl_ChiTietHoaDon 
INSERT INTO tbl_ChiTietHoaDon (MaChiTietHoaDon , MaHoaDon, MaSanPham, SoLuong, TongGia)
VALUES (1, 1, 6, 4, 49500000 )

	select * from tbl_ChiTietHoaDon
-- Thêm nhân viên 
INSERT INTO tbl_NhanVien (MaNhanVien, TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email)VALUES 
('NV001', 'Nguyen Van A', 'Nam', '123 Nguyen Du, Hanoi', '0123456789', 'nv.a@example.com'),
('NV002', 'Tran Thi B', 'Nữ', '456 Le Loi, Ho Chi Minh City', '0987654321', 'nv.b@example.com'),
('NV003', 'Pham Van C', 'Nam', '789 Nguyen Trai, Da Nang', '0369876543', 'nv.c@example.com'),
('NV004', 'Hoang Thi D', 'Nữ', '321 Tran Hung Dao, Hai Phong', '0543216789', 'nv.d@example.com'),
('NV005', 'Le Van E', 'Nam', '654 Nguyen Thi Minh Khai, Can Tho', '0765432109', 'nv.e@example.com'),
('NV006', 'Nguyen Thi F', 'Nữ', '987 Hoang Van Thu, Hue', '0912345678', 'nv.f@example.com'),
('NV007', 'Tran Van G', 'Nam', '258 Vo Thi Sau, Nha Trang', '0887654321', 'nv.g@example.com'),
('NV008', 'Pham Thi H', 'Nữ', '753 Le Lai, Da Lat', '0332145678', 'nv.h@example.com'),
('NV009', 'Hoang Van I', 'Nam', '159 Tran Phu, Quy Nhon', '0598765432', 'nv.i@example.com'),
('NV010', 'Le Thi J', 'Nữ', '852 Hoang Dieu, Vung Tau', '0945678901', 'nv.j@example.com');

-- Thêm khách hàng 
INSERT INTO tbl_KhachHang (MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai)
VALUES
    ('KH001', 'Nguyen Van A', 'Nam', '123 Nguyen Du, Hanoi', '0123456789'),
    ('KH002', 'Tran Thi B', 'Nữ', '456 Le Loi, Ho Chi Minh City', '0987654321'),
    ('KH003', 'Pham Van C', 'Nam', '789 Nguyen Trai, Da Nang', '0369876543'),
    ('KH004', 'Hoang Thi D', 'Nữ', '321 Tran Hung Dao, Hai Phong', '0543216789'),
    ('KH005', 'Le Van E', 'Nam', '654 Nguyen Thi Minh Khai, Can Tho', '0765432109'),
    ('KH006', 'Nguyen Thi F', 'Nữ', '987 Hoang Van Thu, Hue', '0912345678'),
    ('KH007', 'Tran Van G', 'Nam', '258 Vo Thi Sau, Nha Trang', '0887654321'),
    ('KH008', 'Pham Thi H', 'Nữ', '753 Le Lai, Da Lat', '0332145678'),
    ('KH009', 'Hoang Van I', 'Nam', '159 Tran Phu, Quy Nhon', '0598765432'),
    ('KH010', 'Le Thi J', 'Nữ', '852 Hoang Dieu, Vung Tau', '0945678901');


select * from tbl_ChiTietHoaDon

/*Thủ tục thêm khách hàng */
DELIMITER $$

CREATE PROCEDURE Proc_themkh (
    IN p_MaKhachHang CHAR(10),
    IN p_TenKhachHang VARCHAR(50),
    IN p_GioiTinh VARCHAR(10),
    IN p_DiaChi VARCHAR(100),
    IN p_SoDienThoai VARCHAR(15)
)
BEGIN
    INSERT INTO tbl_KhachHang(MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai)
    VALUES (p_MaKhachHang, p_TenKhachHang, p_GioiTinh, p_DiaChi, p_SoDienThoai);
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_themkh('KH012','Le Thi Thuy Duong','Nu','Ha Noi','0987654321');


/*Sửa khách hàng */
DELIMITER $$

CREATE PROCEDURE Proc_suakh2 (
    IN p_MaKhachHang CHAR(10),
    IN p_TenKhachHang VARCHAR(50),
    IN p_GioiTinh VARCHAR(10),
    IN p_DiaChi VARCHAR(100),
    IN p_SoDienThoai VARCHAR(15)
)
BEGIN
    UPDATE tbl_KhachHang
    SET TenKhachHang = p_TenKhachHang,
        GioiTinh = p_GioiTinh,
        DiaChi = p_DiaChi,
        SoDienThoai = p_SoDienThoai
    WHERE MaKhachHang = p_MaKhachHang;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_suakh('KH012','Nguyen Hoang Minh Duc','Nam','Hung Yen','0123456789');

/*Xóa khách hàng */
DELIMITER $$

CREATE PROCEDURE Proc_xoakh (
    IN p_MaKhachHang CHAR(10)
)
BEGIN
    DELETE FROM tbl_KhachHang WHERE MaKhachHang = p_MaKhachHang;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_xoakh('KH012');

select * from tbl_KhachHang


create PROCEDURE SearchKhachHang
    @PageIndex INT,
    @PageSize INT,
    @TenKhachHang VARCHAR(50),
    @DiaChi VARCHAR(100)
AS
BEGIN
    -- Tạo bộ phận trang
    DECLARE @StartRow INT, @EndRow INT
    SET @StartRow = (@PageIndex - 1) * @PageSize + 1
    SET @EndRow = @StartRow + @PageSize - 1

    -- Tạo bảng tạm để lưu trữ kết quả
    CREATE TABLE #TempResult (
        MaKhachHang char(10),
        TenKhachHang VARCHAR(50),
        GioiTinh VARVARCHAR(10),
        DiaChi VARCHAR(100),
        SoDienThoai VARVARCHAR(10)
    )
    -- Tìm kiếm khách hàng theo tiêu chí
    INSERT INTO #TempResult (MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai)
    SELECT MaKhachHang, TenKhachHang, GioiTinh, DiaChi, SoDienThoai
    FROM tbl_KhachHang
    WHERE (TenKhachHang LIKE '%' + @TenKhachHang + '%' OR @TenKhachHang IS NULL)
        AND (DiaChi LIKE '%' + @DiaChi + '%' OR @DiaChi IS NULL)

    -- Lấy tổng số bản ghi
    DECLARE @Total INT
    SET @Total = (SELECT COUNT(*) FROM #TempResult)

    -- Trả về kết quả phân trang
    SELECT *
    FROM (
        SELECT ROW_NUMBER() OVER (ORDER BY MaKhachHang) AS RowNumber, *
        FROM #TempResult
    ) AS PagedResult
    WHERE RowNumber BETWEEN @StartRow AND @EndRow

    -- Xóa bảng tạm
    DROP TABLE #TempResult
END
EXEC SearchKhachHang 1,3,'Nguyen Van A','Hanoi'

DELIMITER $$

CREATE PROCEDURE Proc_getkh (
    IN p_MaKhachHang CHAR(10)
)
BEGIN
    SELECT * FROM tbl_KhachHang WHERE MaKhachHang = p_MaKhachHang;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_getkh('KH012');



/*Phan trang tim kiem kach hang*/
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
    SELECT SQL_CALC_FOUND_ROWS 
           MaKhachHang,
           TenKhachHang,
           DiaChi,
           GioiTinh,
           SoDienThoai
    FROM tbl_KhachHang
    WHERE (p_ten_khach = '' OR TenKhachHang LIKE CONCAT('%', p_ten_khach, '%'))
      AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'))
    ORDER BY TenKhachHang ASC
    LIMIT p_page_size OFFSET v_offset;

    -- Tổng số bản ghi
    SELECT FOUND_ROWS() AS RecordCount;
END$$

DELIMITER ;


	select * from tbl_KhachHang

CALL Proc_KhachHang(1, 3, 'Nguyen', 'Hanoi');

/-------------------------------------------------------nhan vien -----------------------------------------------------------/
/*Nhan vien */

/*Thủ tục thêm khách hàng */
DELIMITER $$

CREATE PROCEDURE Proc_themnv (
    IN p_MaNhanVien VARCHAR(10),
    IN p_TenNhanVien VARCHAR(50),
    IN p_GioiTinh VARCHAR(10),
    IN p_DiaChi VARCHAR(100),
    IN p_SoDienThoai VARCHAR(15),
    IN p_Email VARCHAR(30)
)
BEGIN
    INSERT INTO tbl_NhanVien (MaNhanVien, TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email)
    VALUES (p_MaNhanVien, p_TenNhanVien, p_GioiTinh, p_DiaChi, p_SoDienThoai, p_Email);
END$$

DELIMITER ;

-- Gọi thủ tục trong MySQL
CALL Proc_themnv('NV012','Nguyen Hoang Minh Duc','Nam','Ha Noi','0987654321','duc611@gmail.com');

SELECT * FROM tbl_NhanVien

/*Sửa nhan vien  */
DELIMITER $$

CREATE PROCEDURE Proc_suanv (
    IN p_MaNhanVien VARCHAR(10),
    IN p_TenNhanVien VARCHAR(50),
    IN p_GioiTinh VARCHAR(10),
    IN p_DiaChi VARCHAR(100),
    IN p_SoDienThoai VARCHAR(15),
    IN p_Email VARCHAR(30)
)
BEGIN
    UPDATE tbl_NhanVien
    SET TenNhanVien = p_TenNhanVien,
        GioiTinh    = p_GioiTinh,
        DiaChi      = p_DiaChi,
        SoDienThoai = p_SoDienThoai,
        Email       = p_Email
    WHERE MaNhanVien = p_MaNhanVien;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_suanv('NV012','Nguyen Hoang Minh Duc','Nam','Hung Yen','0123456789','duc123@gmail.com');

SELECT * FROM tbl_NhanVien

/*Xóa nhan vien  */
DELIMITER $$

CREATE PROCEDURE Proc_xoanv (
    IN p_MaNhanVien VARCHAR(10)
)
BEGIN
    DELETE FROM tbl_NhanVien WHERE MaNhanVien = p_MaNhanVien;
END$$

DELIMITER ;
ALTER TABLE tbl_NhanVien CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Gọi thủ tục
CALL Proc_xoanv('NV012');
CALL Proc_xoanv('NV012' COLLATE utf8mb4_unicode_ci);


/*Phan trang tim kiem kach hang*/
DELIMITER $$

CREATE PROCEDURE Proc_NhanVien (
    IN p_page_index INT, 
    IN p_page_size INT,
    IN p_ten_nhanvien VARCHAR(50),
    IN p_dia_chi VARCHAR(100)
)
BEGIN
    DECLARE v_offset INT;

    IF p_page_size > 0 THEN
        SET v_offset = (p_page_index - 1) * p_page_size;

        -- Tổng số bản ghi
        SELECT COUNT(*) AS TotalRecords
        FROM tbl_NhanVien
        WHERE (p_ten_nhanvien = '' OR TenNhanVien LIKE CONCAT('%', p_ten_nhanvien, '%'))
          AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'));

        -- Trả về dữ liệu phân trang
        SELECT MaNhanVien, TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email
        FROM tbl_NhanVien
        WHERE (p_ten_nhanvien = '' OR TenNhanVien LIKE CONCAT('%', p_ten_nhanvien, '%'))
          AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'))
        ORDER BY TenNhanVien ASC
        LIMIT p_page_size OFFSET v_offset;

    ELSE
        -- Nếu page_size = 0 thì trả hết dữ liệu
        SELECT COUNT(*) AS TotalRecords
        FROM tbl_NhanVien
        WHERE (p_ten_nhanvien = '' OR TenNhanVien LIKE CONCAT('%', p_ten_nhanvien, '%'))
          AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'));

        SELECT MaNhanVien, TenNhanVien, GioiTinh, DiaChi, SoDienThoai, Email
        FROM tbl_NhanVien
        WHERE (p_ten_nhanvien = '' OR TenNhanVien LIKE CONCAT('%', p_ten_nhanvien, '%'))
          AND (p_dia_chi = '' OR DiaChi LIKE CONCAT('%', p_dia_chi, '%'))
        ORDER BY TenNhanVien ASC;
    END IF;
END$$

DELIMITER ;

	

DELIMITER $$

CREATE PROCEDURE Proc_getnv (
    IN p_MaNhanVien VARCHAR(10)
)
BEGIN
    SELECT *
    FROM tbl_NhanVien
    WHERE MaNhanVien = p_MaNhanVien;
END$$

DELIMITER ;


select * from tbl_NhanVien
//----------------------------------------------------------------------- Product ----------------------------------------------------------------------

DELIMITER $$

CREATE PROCEDURE Proc_getsanpham (
    IN p_MaSanPham VARCHAR(10)
)
BEGIN
    SELECT * 
    FROM tbl_SanPham 
    WHERE MaSanPham = p_MaSanPham;
END$$

DELIMITER ;


--chưa xứ lý được đoạn này
EXEC sp_helptext 'Proc_themsanpham'

exec Proc_themsanpham 'Laptop của dân IT','6','100','Máy tính này có nhiều thứ thật thú zị '
exec Proc_themsanpham 'Màn hình','9','90','Màn hình siêu phẳng '

select * from tbl_sanpham
select * from tbl_HoaDon
select * from tbl_ChiTietHoaDon
select * from tbl_KhachHang

DELIMITER $$

CREATE PROCEDURE Proc_Suasp (
    IN p_MaSanPham INT,
    IN p_TenSanPham NVARCHAR(50),
    IN p_MaLoaiHang INT,
    IN p_SoLuong INT,
    IN p_MoTa VARCHAR(100)
)
BEGIN
    UPDATE tbl_SanPham
    SET TenSanPham = p_TenSanPham,
        MaLoaiHang = p_MaLoaiHang,
        SoLuong    = p_SoLuong,
        MoTa       = p_MoTa
    WHERE MaSanPham = p_MaSanPham;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_Suasp(12,'Laptop của dân IT',6,100,'Máy tính này có nhiều thứ thật thú zị');


SELECT * FROM tbl_SanPham 
WHERE TenSanPham LIKE '%Máy tính%' COLLATE utf8_general_ci;

DELIMITER $$

CREATE PROCEDURE Proc_SanPham (
    IN p_page_index INT,
    IN p_page_size INT,
    IN p_ten_sanpham VARCHAR(50)
)
BEGIN
    DECLARE v_offset INT;
    SET v_offset = (p_page_index - 1) * p_page_size;

    -- Tổng số bản ghi
    SELECT COUNT(*) AS TotalRecords
    FROM tbl_SanPham
    WHERE (p_ten_sanpham = '' OR TenSanPham LIKE CONCAT('%', p_ten_sanpham, '%'));

    -- Dữ liệu phân trang
    SELECT MaSanPham, TenSanPham, MaLoaiHang, SoLuong, MoTa
    FROM tbl_SanPham
    WHERE (p_ten_sanpham = '' OR TenSanPham LIKE CONCAT('%', p_ten_sanpham, '%'))
    ORDER BY TenSanPham ASC
    LIMIT p_page_size OFFSET v_offset;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_SanPham(1, 5, 'Laptop');


DELIMITER $$

CREATE PROCEDURE Proc_xoasp (
    IN p_MaSanPham INT
)
BEGIN
    DELETE FROM tbl_SanPham WHERE MaSanPham = p_MaSanPham;
END$$

DELIMITER ;

-- Gọi thủ tục
CALL Proc_xoasp(12);




/****** Object:  StoredProcedure `dbo`.`GetMayTinhProc`    Script Date: 01-Dec-23 8:16:24 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON

create PROCEDURE `dbo`.`GetMayTinhProc`
AS
BEGIN
    -- Lấy ra tất cả sản phẩm có tên là "máy tính"
    SELECT * 
    FROM tbl_SanPham
    WHERE TenSanPham = 'Máy tính';
END;

/****** Object:  StoredProcedure `dbo`.`GetLaptopProc`    Script Date: 01-Dec-23 8:15:33 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON


--
create PROCEDURE `dbo`.`GetLaptopProc`
AS
BEGIN
    -- Lấy ra tất cả sản phẩm có tên là "máy tính"
    SELECT * 
    FROM tbl_SanPham
    WHERE TenSanPham = 'Laptop';
END;
exec GetMayTinhProc
-----------------------------------------------------------------------------------------hoa don --------------------------------------------------------------------------------------------------------
-- get by id 
/****** Object:  StoredProcedure `dbo`.`Proc_sp_hoadon_get_by_id`    Script Date: 01-Dec-23 8:18:49 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON

create PROC `dbo`.`Proc_sp_hoadon_get_by_id`(@MaHoaDon int)
AS
    BEGIN
        SELECT h.*, 
        (
            SELECT c.*
            FROM tbl_ChiTietHoaDon AS c
            WHERE h.MaHoaDon = c.MaHoaDon FOR JSON PATH
        ) AS list_json_chitiethoadon
        FROM tbl_HoaDon AS h
        WHERE
		
		h.MaHoaDon = @MaHoaDon;
    END;
-- create hóa đơn 
/****** Object:  StoredProcedure `dbo`.`Proc_sp_hoadon_create`    Script Date: 01-Dec-23 8:19:03 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON

create PROC `dbo`.`Proc_sp_hoadon_create`
(@TongGia int,
 @NgayTao datetime,
 @NgayDuyet datetime,
 @TenKhachHang VARCHAR(50), 
 @GioiTinh bit,
 @Diachi       VARCHAR(250),
 @SoDienThoai VARVARCHAR(10),
 @TrangThai bit,  
 @list_json_chitiethoadon VARCHAR(MAX)
)
AS
    BEGIN
		DECLARE @MaHoaDon INT;
        INSERT INTO tbl_HoaDon
                (TongGia,
				NgayTao,
				NgayDuyet,
				TenKhachHang, 
				GioiTinh,
                 Diachi, 
				 SoDienThoai,
                 TrangThai               
                )
                VALUES
                (@TongGia,
				@NgayTao,
				@NgayDuyet,
				@TenKhachHang, 
				@GioiTinh,
                 @DiaChi, 
				 @SoDienThoai,
                 @TrangThai
                );

				SET @MaHoaDon = (SELECT LAST_INSERT_ID());
                IF(@list_json_chitiethoadon IS NOT NULL)
                    BEGIN
                        INSERT INTO tbl_ChiTietHoaDon
						 (MaSanPham, 
						  MaHoaDon,
                          SoLuong, 
                          TongGia               
                        )
                    SELECT JSON_VALUE(p.value, '$.maSanPham'), 
                            @MaHoaDon, 
                            JSON_VALUE(p.value, '$.soLuong'), 
                            JSON_VALUE(p.value, '$.tongGia')    
                    FROM OPENJSON(@list_json_chitiethoadon) AS p;
                END;
        SELECT '';
    END;

	select * from tbl_SanPham
	select * from tbl_HoaDon
	select * from tbl_ChiTietHoaDon

--


-- update hóa đơn
/****** Object:  StoredProcedure `dbo`.`Proc_sp_hoa_don_update`    Script Date: 01-Dec-23 8:19:21 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON
create  PROC `dbo`.`Proc_sp_hoa_don_update`
(@MaHoaDon   int, 
 @TongGia int,
 @NgayTao datetime,
 @NgayDuyet datetime,
 @TenKhachHang VARCHAR(50), 
 @GioiTinh bit,
 @Diachi       VARCHAR(250), 
 @SoDienThoai VARVARCHAR(10),
 @TrangThai bit,  
 @list_json_chitiethoadon VARCHAR(MAX)
)
AS
    BEGIN
		UPDATE tbl_HoaDon
		SET
			
			TongGia = @TongGia,
			NgayTao = @NgayTao,
			NgayDuyet = @NgayDuyet,
			TenKhachHang  = @TenKhachHang,
			GioiTinh = @GioiTinh,
			Diachi = @Diachi,
			SoDienThoai =@SoDienThoai,
			TrangThai = @TrangThai
		WHERE MaHoaDon = @MaHoaDon;
		
		IF(@list_json_chitiethoadon IS NOT NULL) 
		BEGIN
			 -- Insert data to temp table 
		   SELECT
			  JSON_VALUE(p.value, '$.maChiTietHoaDon') as maChiTietHoaDon,
			  JSON_VALUE(p.value, '$.MaHoaDon') as MaHoaDon,
			  JSON_VALUE(p.value, '$.maSanPham') as maSanPham,
			  JSON_VALUE(p.value, '$.soLuong') as soLuong,
			  JSON_VALUE(p.value, '$.tongGia') as tongGia,
			  JSON_VALUE(p.value, '$.status') AS status 
			  INTO #Results 
		   FROM OPENJSON(@list_json_chitiethoadon) AS p;
		 
		 -- Insert data to table with STATUS = 1;
			INSERT INTO tbl_ChiTietHoaDon (
						  MaSanPham, 
						  MaHoaDon,
                          SoLuong, 
                          TongGia ) 
			   SELECT
				  #Results.maSanPham,
				  @MaHoaDon,
				  #Results.soLuong,
				  #Results.tongGia			 
			   FROM  #Results 
			   WHERE #Results.status = '1' 
			
			-- Update data to table with STATUS = 2
			  UPDATE tbl_ChiTietHoaDon 
			  SET
				 SoLuong = #Results.soLuong,
				 TongGia = #Results.tongGia
			  FROM #Results 
			  WHERE  tbl_ChiTietHoaDon.MaChiTietHoaDon = #Results.MaChiTietHoaDon AND #Results.status = '2';
			
			-- Delete data to table with STATUS = 3
			DELETE C
			FROM tbl_ChiTietHoaDon C
			INNER JOIN #Results R
				ON C.MaChiTietHoaDon=R.MaChiTietHoaDon
			WHERE R.status = '3';
			DROP TABLE #Results;
		END;
        SELECT '';
    END;

--/---------------------------------------------------------- thong ke khach ---------------------------------------------------------


create PROC Proc_sp_thong_ke_khach (
			@page_index  INT, 
            @page_size   INT,
			@ten_khach Nvarchar(50),
			@fr_NgayTao datetime, 
			@to_NgayTao datetime
)
AS
    BEGIN
        DECLARE @RecordCount BIGINT;
        IF(@page_size <> 0)
            BEGIN
						SET NOCOUNT ON;
                        SELECT(ROW_NUMBER() OVER(
                              ORDER BY h.NgayTao ASC)) AS RowNumber, 
                              s.MaSanPham,
							  s.TenSanPham,
							  c.SoLuong,
							  c.TongGia,
							  h.NgayTao,
							  h.TenKhachHang,
							  h.Diachi
                        INTO #Results1
                        FROM tbl_HoaDon  h
						inner join tbl_ChiTietHoaDon c on c.MaHoaDon = h.MaHoaDon
						inner join tbl_SanPham s on s.MaSanPham = c.MaSanPham
					    WHERE  (@ten_khach = '' Or h.TenKhachHang like '%'+@ten_khach+'%') and						
						((@fr_NgayTao IS NULL
                        AND @to_NgayTao IS NULL)
                        OR (@fr_NgayTao IS NOT NULL
                            AND @to_NgayTao IS NULL
                            AND h.NgayTao >= @fr_NgayTao)
                        OR (@fr_NgayTao IS NULL
                            AND @to_NgayTao IS NOT NULL
                            AND h.NgayTao <= @to_NgayTao)
                        OR (h.NgayTao BETWEEN @fr_NgayTao AND @to_NgayTao))              
                        SELECT @RecordCount = COUNT(*)
                        FROM #Results1;
                        SELECT *, 
                               @RecordCount AS RecordCount
                        FROM #Results1
                        WHERE ROWNUMBER BETWEEN(@page_index - 1) * @page_size + 1 AND(((@page_index - 1) * @page_size + 1) + @page_size) - 1
                              OR @page_index = -1;
                        DROP TABLE #Results1; 
            END;
            ELSE
            BEGIN
						SET NOCOUNT ON;
                        SELECT(ROW_NUMBER() OVER(
                              ORDER BY h.NgayTao ASC)) AS RowNumber, 
                              s.MaSanPham,
							  s.TenSanPham,
							  c.SoLuong,
							  c.TongGia,
							  h.NgayTao,
							  h.TenKhachHang,
							  h.Diachi
                        INTO #Results2
                        FROM tbl_HoaDon  h
						inner join tbl_ChiTietHoaDon c on c.MaHoaDon = h.MaHoaDon
						inner join tbl_SanPham s on s.MaSanPham = c.MaSanPham
					    WHERE  (@ten_khach = '' Or h.TenKhachHang like '%'+@ten_khach+'%') and						
						((@fr_NgayTao IS NULL
                        AND @to_NgayTao IS NULL)
                        OR (@fr_NgayTao IS NOT NULL
                            AND @to_NgayTao IS NULL
                            AND h.NgayTao >= @fr_NgayTao)
                        OR (@fr_NgayTao IS NULL
AND @to_NgayTao IS NOT NULL
                            AND h.NgayTao <= @to_NgayTao)
                        OR (h.NgayTao BETWEEN @fr_NgayTao AND @to_NgayTao))              
                        SELECT @RecordCount = COUNT(*)
                        FROM #Results2;
                        SELECT *, 
                               @RecordCount AS RecordCount
                        FROM #Results2                        
                        DROP TABLE #Results2; 
        END;
    END;
	exec Proc_sp_thong_ke_khach 1,10,'',null,null
-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


/****** Object:  StoredProcedure `dbo`.`Proc_GetAllKhachHang`    Script Date: 01-Dec-23 8:16:45 AM ******/
SET ANSI_NULLS ON




SET QUOTED_IDENTIFIER ON

create PROCEDURE `dbo`.`Proc_GetAllKhachHang`
AS
BEGIN
    SELECT * FROM tbl_KhachHang;
END;
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
create PROCEDURE Proc_GetAllNhanVien
AS
BEGIN
    SELECT * FROM tbl_NhanVien;
END;
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
/****** Object:  StoredProcedure `dbo`.`Proc_GetAllSanPham`    Script Date: 01-Dec-23 8:17:10 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON


create PROCEDURE `dbo`.`Proc_GetAllSanPham`
AS
BEGIN
    SELECT * FROM tbl_SanPham;
END;
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

/****** Object:  StoredProcedure `dbo`.`Proc_login`    Script Date: 01-Dec-23 8:17:31 AM ******/
SET ANSI_NULLS ON

SET QUOTED_IDENTIFIER ON


create PROCEDURE `dbo`.`Proc_login`(@taikhoan varchar(50), @matkhau varchar(50))
AS
    BEGIN
      SELECT  *
      FROM tbl_TaiKhoan
      where TenTaiKhoan= @taikhoan and MatKhau = @matkhau;
    END;

	exec Proc_login 'admin','admin';
	exec Proc_login 'user','user'


-- Xóa bảng hóa đơn 
create PROC Proc_xoasp
@MaChiTietHoaDon int
AS
BEGIN
    DECLARE @MaHoaDonToDelete int
    SELECT @MaHoaDonToDelete = MaHoaDon FROM tbl_ChiTietHoaDon WHERE MaChiTietHoaDon = @MaChiTietHoaDon

    DELETE FROM tbl_ChiTietHoaDon WHERE MaChiTietHoaDon = @MaChiTietHoaDon
    DELETE FROM tbl_HoaDon WHERE MaHoaDon = @MaHoaDonToDelete
END


select * from tbl_SanPham
select * from tbl_HoaDon
select * from tbl_ChiTietHoaDon

-- Tạo lấy sản phẩm bán chạy theo số lượng 
create PROC Proc_getsanphambanchay
	@top int
AS
BEGIN
    -- Lấy ra các sản phẩm có số lượng lớn hơn 100
    SELECT Top(@top)* FROM tbl_SanPham WHERE SoLuong >= 120; 
END
---------------------------------------------------------------------------------------slide -----------------------------------------------

CREATE PROC GetSlides
AS
BEGIN
    SELECT * FROM tbl_Slide;
END;


CREATE TABLE IF NOT EXISTS DanhGia (
    DanhGiaID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    SanPhamID INT NOT NULL,
    NoiDung TEXT,
    SoSao INT CHECK (SoSao >= 1 AND SoSao <= 5),
    NgayTao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (UserID) REFERENCES tbl_TaiKhoan(MaTaiKhoan),
    FOREIGN KEY (SanPhamID) REFERENCES tbl_SanPham(MaSanPham)
);
drop table tbl_danhgia
INSERT INTO DanhGia (UserID, SanPhamID, NoiDung, SoSao)
VALUES (2, 1, 'Sản phẩm rất tốt, giao hàng nhanh!', 5);

-- phản hồi đánh giá
CREATE TABLE PhanHoiDanhGia (
  PhanHoiID INT AUTO_INCREMENT PRIMARY KEY,
  DanhGiaID INT NOT NULL,
  AdminID INT NOT NULL,
  NoiDung TEXT NOT NULL,
  NgayPhanHoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (DanhGiaID) REFERENCES DanhGia(DanhGiaID) ON DELETE CASCADE
);
ALTER TABLE DanhGia ADD Reply TEXT NULL;


DELIMITER $$

-- Xoá (nếu đã tồn tại) rồi tạo lại procedure: Top sản phẩm bán chạy
DROP PROCEDURE IF EXISTS ThongKeSanPhamBanChay$$
CREATE PROCEDURE ThongKeSanPhamBanChay (IN p_Limit INT)
BEGIN
    SELECT 
        sp.MaSanPham,
        sp.TenSanPham,
        SUM(ct.SoLuong) AS TongSoLuongBan,
        SUM(COALESCE(ct.TongGia, ct.SoLuong * sp.Gia)) AS TongDoanhThu
    FROM tbl_ChiTietHoaDon ct
    JOIN tbl_SanPham sp ON sp.MaSanPham = ct.MaSanPham
    JOIN tbl_HoaDon hd ON hd.MaHoaDon = ct.MaHoaDon
    GROUP BY sp.MaSanPham, sp.TenSanPham
    ORDER BY TongSoLuongBan DESC
    LIMIT p_Limit;
END$$

-- Xoá (nếu đã tồn tại) rồi tạo lại procedure: Doanh thu theo tháng trong 1 năm
DROP PROCEDURE IF EXISTS ThongKeDoanhThuTheoThang$$
CREATE PROCEDURE ThongKeDoanhThuTheoThang (IN p_Year INT)
BEGIN
    SELECT 
        MONTH(hd.NgayTao) AS Thang,
        SUM(COALESCE(ct.TongGia, ct.SoLuong * sp.Gia)) AS TongDoanhThu
    FROM tbl_HoaDon hd
    JOIN tbl_ChiTietHoaDon ct ON hd.MaHoaDon = ct.MaHoaDon
    JOIN tbl_SanPham sp ON sp.MaSanPham = ct.MaSanPham
    WHERE YEAR(hd.NgayTao) = p_Year
    GROUP BY MONTH(hd.NgayTao)
    ORDER BY Thang;
END$$

DELIMITER ;


DELIMITER $$

-- Xoá nếu đã tồn tại
DROP PROCEDURE IF EXISTS ThongKeDoanhThuTheoNgay$$

-- Tạo mới
CREATE PROCEDURE ThongKeDoanhThuTheoNgay(IN p_Date DATE)
BEGIN
    SELECT 
        DATE(hd.NgayTao) AS Ngay,
        SUM(COALESCE(ct.TongGia, ct.SoLuong * sp.Gia)) AS TongDoanhThu
    FROM tbl_HoaDon hd
    JOIN tbl_ChiTietHoaDon ct ON hd.MaHoaDon = ct.MaHoaDon
    JOIN tbl_SanPham sp ON sp.MaSanPham = ct.MaSanPham
    WHERE DATE(hd.NgayTao) = p_Date
    GROUP BY DATE(hd.NgayTao);
END$$

DELIMITER ;
CALL ThongKeDoanhThuTheoNgay('2025-10-16');

CALL ThongKeSanPhamBanChay(5);        -- Top 5 sản phẩm theo số lượng bán
CALL ThongKeDoanhThuTheoThang(2025);  -- Doanh thu từng tháng của năm 2025

SHOW CREATE TABLE tbl_HoaDon;
SHOW CREATE TABLE tbl_ChiTietHoaDon;
SHOW CREATE TABLE tbl_SanPham;

SELECT * FROM tbl_HoaDon WHERE UserId = 12;
SELECT * FROM tbl_ChiTietHoaDon WHERE MaHoaDon = 55;

SELECT COUNT(*) AS total
FROM tbl_ChiTietHoaDon c
JOIN tbl_HoaDon h ON c.MaHoaDon = h.MaHoaDon
WHERE h.UserId = 11 AND c.MaSanPham = 1;
SELECT * FROM tbl_ChiTietHoaDon WHERE MaHoaDon = 55;
SELECT MaHoaDon FROM tbl_HoaDon WHERE UserId = 11;
SELECT * FROM tbl_ChiTietHoaDon WHERE MaHoaDon = 56;
UPDATE tbl_HoaDon SET UserId = 11 WHERE MaHoaDon = 56;
SELECT MaHoaDon, TrangThai FROM tbl_HoaDon WHERE MaHoaDon = 73;

SELECT * 
FROM tbl_HoaDon hd
JOIN tbl_ChiTietHoaDon ct ON hd.MaHoaDon = ct.MaHoaDon
WHERE hd.UserId = 12 AND hd.TrangThai = 3;

SELECT DISTINCT  
  p.MaSanPham AS id,  
  p.TenSanPham AS name,  
  p.Gia AS price,  
  p.HinhAnh AS image,  
  h.MaHoaDon
FROM tbl_chitiethoadon c
JOIN tbl_hoadon h ON c.MaHoaDon = h.MaHoaDon
JOIN tbl_sanpham p ON c.MaSanPham = p.MaSanPham
WHERE h.UserId = 12
ORDER BY h.MaHoaDon DESC;

CREATE TABLE IF NOT EXISTS Notifications (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    UserId INT NOT NULL,
    Type VARCHAR(50) NOT NULL,         -- Loại thông báo: SALE, ORDER, PAYMENT
    Title VARCHAR(255) NOT NULL,       -- Tiêu đề thông báo
    Content TEXT,                      -- Nội dung chi tiết
    IsRead BOOLEAN DEFAULT FALSE,      -- Đã đọc hay chưa
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES tbl_taikhoan(MaTaiKhoan)
);

-- Đếm số sản phẩm theo từng loại
SELECT MaLoaiHang, COUNT(*) AS SoLuongSanPham
FROM tbl_SanPham
GROUP BY MaLoaiHang;

ALTER TABLE tbl_taikhoan
ADD DiaChi NVARCHAR(255);

UPDATE tbl_taikhoan SET DiaChi = N'123 Lý Thường Kiệt, Q.10, TP.HCM' WHERE MaTaiKhoan = 1;
UPDATE tbl_taikhoan SET DiaChi = N'45 Nguyễn Huệ, Q.1, TP.HCM' WHERE MaTaiKhoan = 2;
UPDATE tbl_taikhoan SET DiaChi = N'89 Trần Hưng Đạo, TP.Hà Nội' WHERE MaTaiKhoan = 10;
UPDATE tbl_taikhoan SET DiaChi = N'22 Hai Bà Trưng, TP.Đà Nẵng' WHERE MaTaiKhoan = 11;
UPDATE tbl_taikhoan SET DiaChi = N'55 Nguyễn Văn Cừ, TP.Cần Thơ' WHERE MaTaiKhoan = 12;
UPDATE tbl_taikhoan SET DiaChi = N'99 Lê Lợi, TP.Huế' WHERE MaTaiKhoan = 13;
UPDATE tbl_taikhoan SET DiaChi = N'17 Nguyễn Thị Minh Khai, TP.HCM' WHERE MaTaiKhoan = 14;
UPDATE tbl_taikhoan SET DiaChi = N'203 Phan Chu Trinh, TP.Đà Lạt' WHERE MaTaiKhoan = 15;

ALTER TABLE tbl_taikhoan
ADD SoDienThoai VARCHAR(15);

UPDATE tbl_taikhoan SET SoDienThoai = '0909123456' WHERE MaTaiKhoan = 1;
UPDATE tbl_taikhoan SET SoDienThoai = '0912345678' WHERE MaTaiKhoan = 2;
UPDATE tbl_taikhoan SET SoDienThoai = '0987654321' WHERE MaTaiKhoan = 10;
UPDATE tbl_taikhoan SET SoDienThoai = '0971234567' WHERE MaTaiKhoan = 11;
UPDATE tbl_taikhoan SET SoDienThoai = '0967890123' WHERE MaTaiKhoan = 12;
UPDATE tbl_taikhoan SET SoDienThoai = '0934567890' WHERE MaTaiKhoan = 13;
UPDATE tbl_taikhoan SET SoDienThoai = '0923456789' WHERE MaTaiKhoan = 14;
UPDATE tbl_taikhoan SET SoDienThoai = '0911222333' WHERE MaTaiKhoan = 15;

ALTER TABLE tbl_taikhoan
ADD HoTen NVARCHAR(100);

-- 1. Thêm cột họ tên
ALTER TABLE tbl_taikhoan
ADD HoTen NVARCHAR(100);

-- 2. Cập nhật họ tên và địa chỉ theo email (dựa trên dữ liệu bạn cung cấp)

UPDATE tbl_taikhoan
SET HoTen = N'Đức Admin', DiaChi = N'123 Lý Thường Kiệt, Q.10, TP.HCM'
WHERE MaTaiKhoan = 1;

UPDATE tbl_taikhoan
SET HoTen = N'Đức User', DiaChi = N'45 Nguyễn Huệ, Q.1, TP.HCM'
WHERE MaTaiKhoan = 2;

UPDATE tbl_taikhoan
SET HoTen = N'Anh Nguyễn', DiaChi = N'89 Trần Hưng Đạo, TP.Hà Nội'
WHERE MaTaiKhoan = 10;

UPDATE tbl_taikhoan
SET HoTen = N'Duy Trần', DiaChi = N'22 Hai Bà Trưng, TP.Đà Nẵng'
WHERE MaTaiKhoan = 11;

UPDATE tbl_taikhoan
SET HoTen = N'Luyện Phạm', DiaChi = N'55 Nguyễn Văn Cừ, TP.Cần Thơ'
WHERE MaTaiKhoan = 12;

UPDATE tbl_taikhoan
SET HoTen = N'Bình Lê', DiaChi = N'99 Lê Lợi, TP.Huế'
WHERE MaTaiKhoan = 13;

UPDATE tbl_taikhoan
SET HoTen = N'Hùng Nguyễn', DiaChi = N'17 Nguyễn Thị Minh Khai, TP.HCM'
WHERE MaTaiKhoan = 14;

UPDATE tbl_taikhoan
SET HoTen = N'Hồng Phạm', DiaChi = N'203 Phan Chu Trinh, TP.Đà Lạt'
WHERE MaTaiKhoan = 15;

DESC tbl_SanPham;
DESCRIBE tbl_HoaDon;
DESCRIBE DanhGia;
desc tbl_taikhoan;

SHOW TABLES;

ALTER TABLE tbl_taikhoan ADD COLUMN TichXu INT DEFAULT 0;
ALTER TABLE tbl_taikhoan ADD COLUMN SoLanHuyDon INT DEFAULT 0;
ALTER TABLE tbl_taikhoan ADD COLUMN BiKhoaThanhToan BOOLEAN DEFAULT 0;
ALTER TABLE tbl_taikhoan ADD COLUMN NgayMoKhoa DATETIME NULL;

