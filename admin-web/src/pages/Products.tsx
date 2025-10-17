import React, { useEffect, useState } from "react";
import { Table, Button, Popconfirm, message, Tag } from "antd";
import axios from "axios";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

// 🧱 Interface cho sản phẩm (khớp với CSDL tbl_SanPham)
interface Product {
  MaSanPham: number;
  TenSanPham: string;
  MaLoaiHang: number;
  SoLuong: number;
  DaBan: number;
  MoTa: string;
  TrangThai: number;
  HinhAnh: string;
  Gia: number;
  HinhAnhPhu?: string[];
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // 🧩 Hàm load dữ liệu từ API
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Product[]>("http://localhost:3000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi tải sản phẩm:", err);
      message.error("Không thể tải danh sách sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🗑️ Xóa sản phẩm
  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`);
      message.success("Đã xóa sản phẩm thành công!");
      setProducts((prev) => prev.filter((item) => item.MaSanPham !== id));
    } catch (err) {
      console.error("Lỗi khi xóa sản phẩm:", err);
      message.error("Không thể xóa sản phẩm!");
    }
  };

  // 🖼️ Render ảnh đầy đủ URL
  const getFullImageUrl = (path: string) => {
    if (!path) return "";
    return path.startsWith("http") ? path : `http://localhost:3000/${path}`;
  };

  // 💡 Cấu hình bảng hiển thị
  const columns = [
    {
      title: "Ảnh",
      dataIndex: "HinhAnh",
      key: "HinhAnh",
      render: (img: string) => (
        <img
          src={getFullImageUrl(img)}
          alt="product"
          style={{ width: 60, height: 60, borderRadius: 8, objectFit: "cover" }}
        />
      ),
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "TenSanPham",
      key: "TenSanPham",
      render: (text: string) => <b>{text}</b>,
    },
    { title: "Loại hàng", dataIndex: "MaLoaiHang", key: "MaLoaiHang" },
    { title: "Tồn kho", dataIndex: "SoLuong", key: "SoLuong" },
    { title: "Đã bán", dataIndex: "DaBan", key: "DaBan" },
    {
      title: "Giá (₫)",
      dataIndex: "Gia",
      key: "Gia",
      render: (price: number) => (
        <span style={{ color: "#1677ff", fontWeight: 500 }}>
          {Number(price).toLocaleString()}₫
        </span>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "TrangThai",
      key: "TrangThai",
      render: (status: number) =>
        status === 1 ? (
          <Tag color="green">Hiển thị</Tag>
        ) : (
          <Tag color="red">Ẩn</Tag>
        ),
    },
    {
      title: "Mô tả",
      dataIndex: "MoTa",
      key: "MoTa",
      ellipsis: true,
    },
{
  title: "Hành động",
  key: "action",
  align: "center" as const,
  render: (_: any, record: Product) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
      }}
    >
      <Button
        type="text"
        icon={<EditOutlined style={{ color: "#000" }} />} // icon đen trắng
        onClick={() =>
          (window.location.href = `/products/edit/${record.MaSanPham}`)
        }
        style={{ color: "#000", fontWeight: 500 }}
      >
        Sửa
      </Button>

      <Popconfirm
        title="Bạn có chắc muốn xóa sản phẩm này?"
        onConfirm={() => handleDelete(record.MaSanPham)}
      >
        <Button
          type="text"
          icon={<DeleteOutlined style={{ color: "red" }} />}
          style={{ color: "red", fontWeight: 500 }}
        >
          Xóa
        </Button>
      </Popconfirm>
    </div>
  ),
},
  ];

  return (
    <div style={{ padding: 24, backgroundColor: "#fff" }}>
      <h2 style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>
        📦 Quản lý sản phẩm
      </h2>

      <Button
        type="primary"
        style={{ marginBottom: 16 }}
        onClick={() => (window.location.href = "/products/add")}
      >
        ➕ Thêm sản phẩm
      </Button>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="MaSanPham"
        loading={loading}
        bordered
        pagination={{ pageSize: 6 }}
      />
    </div>
  );
};

export default Products;
