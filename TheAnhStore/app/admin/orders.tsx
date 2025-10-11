import React, { useEffect, useState } from "react";

const API_ORDER_URL = "http://localhost:3000/api/orders";

const TRANG_THAI: Record<number, string> = {
  0: "Chờ xác nhận",
  1: "Đã xác nhận",
  2: "Đang giao hàng",
  3: "Giao thành công",
  4: "Đã hủy",
};

const HINH_THUC_THANH_TOAN: Record<string, string> = {
  cod: "Nhận hàng tại nhà",
  momo: "Ví MoMo",
  banking: "Chuyển khoản ngân hàng",
};

interface Order {
  MaHoaDon: number;
  TenKhachHang: string;
  SoDienThoai: string;
  TongGia: number;
  DiaChi: string;
  HinhThucThanhToan: string;
  TrangThai: number;
}

export default function AdminOrderPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<number | "all">("all");

  const fetchOrders = async () => {
    try {
      const res = await fetch(API_ORDER_URL);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("❌ Lỗi khi tải hóa đơn:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: number, newStatus: number) => {
    try {
      const res = await fetch(`${API_ORDER_URL}/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ TrangThai: newStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        console.log("✅ Cập nhật thành công:", data);
        fetchOrders();
      } else {
        console.warn("❌ Cập nhật thất bại:", data);
      }
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật trạng thái:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((o) => o.TrangThai === activeTab);

  if (loading) return <p style={{ marginTop: 50 }}>Đang tải...</p>;

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: 20 }}>📦 Quản lý đơn hàng</h1>

      {/* Tabs */}
      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <button
          onClick={() => setActiveTab("all")}
          style={{
            padding: "8px 16px",
            backgroundColor: activeTab === "all" ? "#007bff" : "#f0f0f0",
            color: activeTab === "all" ? "#fff" : "#000",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Tất cả
        </button>
        {Object.entries(TRANG_THAI).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(parseInt(key))}
            style={{
              padding: "8px 16px",
              backgroundColor:
                activeTab === parseInt(key) ? "#007bff" : "#f0f0f0",
              color: activeTab === parseInt(key) ? "#fff" : "#000",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Orders */}
      {filteredOrders.length === 0 ? (
        <p>Không có đơn hàng</p>
      ) : (
        filteredOrders.map((item) => (
          <div
            key={item.MaHoaDon}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 16,
              marginBottom: 12,
              backgroundColor: "#f9f9f9",
            }}
          >
            <p>
              <strong>KH:</strong> {item.TenKhachHang}
            </p>
            <p>
              <strong>SDT:</strong> {item.SoDienThoai}
            </p>
            <p>
              <strong>Tổng:</strong> {item.TongGia.toLocaleString()}₫
            </p>
            <p>
              <strong>HTTT:</strong>{" "}
              {HINH_THUC_THANH_TOAN[item.HinhThucThanhToan] ||
                item.HinhThucThanhToan}
            </p>
            <p>
              <strong>Địa chỉ:</strong> {item.DiaChi}
            </p>
            <p>
              <strong>Trạng thái:</strong>{" "}
              <select
                value={item.TrangThai}
                onChange={(e) =>
                  updateStatus(item.MaHoaDon, parseInt(e.target.value))
                }
                style={{ padding: 4, borderRadius: 4 }}
              >
                {Object.entries(TRANG_THAI).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </p>
          </div>
        ))
      )}
    </div>
  );
}
