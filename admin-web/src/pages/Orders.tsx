// import { useEffect, useState } from "react";
// const API_ORDER_URL = "http://localhost:3000/api/orders";

// const TRANG_THAI: Record<number, string> = {
//   0: "Chờ xác nhận",
//   1: "Đã xác nhận",
//   2: "Đang giao hàng",
//   3: "Giao thành công",
//   4: "Đã hủy",
// };

// const HINH_THUC_THANH_TOAN: Record<string, string> = {
//   cod: "Nhận hàng tại nhà",
//   momo: "Ví MoMo",
//   banking: "Chuyển khoản ngân hàng",
// };

// interface Order {
//   MaHoaDon: number;
//   TenKhachHang: string;
//   SoDienThoai: string;
//   TongGia: number;
//   DiaChi: string;
//   HinhThucThanhToan: string;
//   TrangThai: number;
// }

// export default function AdminOrderPage() {
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState<number | "all">("all");

//   const fetchOrders = async () => {
//     try {
//       const res = await fetch(API_ORDER_URL);
//       const data = await res.json();
//       setOrders(data);
//     } catch (err) {
//       console.error("❌ Lỗi khi tải hóa đơn:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateStatus = async (orderId: number, newStatus: number) => {
//     try {
//       const res = await fetch(`${API_ORDER_URL}/${orderId}/status`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ TrangThai: newStatus }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         console.log("✅ Cập nhật thành công:", data);
//         fetchOrders();
//       } else {
//         console.warn("❌ Cập nhật thất bại:", data);
//       }
//     } catch (err) {
//       console.error("❌ Lỗi khi cập nhật trạng thái:", err);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const filteredOrders =
//     activeTab === "all"
//       ? orders
//       : orders.filter((o) => o.TrangThai === activeTab);

//   if (loading) return <p style={{ marginTop: 50 }}>Đang tải...</p>;

//   return (
//     <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
//       <h1 style={{ marginBottom: 20 }}>📦 Quản lý đơn hàng</h1>

//       {/* Tabs */}
//       <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
//         <button
//           onClick={() => setActiveTab("all")}
//           style={{
//             padding: "8px 16px",
//             backgroundColor: activeTab === "all" ? "#007bff" : "#f0f0f0",
//             color: activeTab === "all" ? "#fff" : "#000",
//             border: "none",
//             borderRadius: 4,
//             cursor: "pointer",
//           }}
//         >
//           Tất cả
//         </button>
//         {Object.entries(TRANG_THAI).map(([key, label]) => (
//           <button
//             key={key}
//             onClick={() => setActiveTab(parseInt(key))}
//             style={{
//               padding: "8px 16px",
//               backgroundColor:
//                 activeTab === parseInt(key) ? "#007bff" : "#f0f0f0",
//               color: activeTab === parseInt(key) ? "#fff" : "#000",
//               border: "none",
//               borderRadius: 4,
//               cursor: "pointer",
//             }}
//           >
//             {label}
//           </button>
//         ))}
//       </div>

//       {/* Orders */}
//       {filteredOrders.length === 0 ? (
//         <p>Không có đơn hàng</p>
//       ) : (
//         filteredOrders.map((item) => (
//           <div
//             key={item.MaHoaDon}
//             style={{
//               border: "1px solid #ddd",
//               borderRadius: 8,
//               padding: 16,
//               marginBottom: 12,
//               backgroundColor: "#f9f9f9",
//             }}
//           >
//             <p>
//               <strong>KH:</strong> {item.TenKhachHang}
//             </p>
//             <p>
//               <strong>SDT:</strong> {item.SoDienThoai}
//             </p>
//             <p>
//               <strong>Tổng:</strong> {item.TongGia.toLocaleString()}₫
//             </p>
//             <p>
//               <strong>HTTT:</strong>{" "}
//               {HINH_THUC_THANH_TOAN[item.HinhThucThanhToan] ||
//                 item.HinhThucThanhToan}
//             </p>
//             <p>
//               <strong>Địa chỉ:</strong> {item.DiaChi}
//             </p>
//             <p>
//               <strong>Trạng thái:</strong>{" "}
//               <select
//                 value={item.TrangThai}
//                 onChange={(e) =>
//                   updateStatus(item.MaHoaDon, parseInt(e.target.value))
//                 }
//                 style={{ padding: 4, borderRadius: 4 }}
//               >
//                 {Object.entries(TRANG_THAI).map(([key, label]) => (
//                   <option key={key} value={key}>
//                     {label}
//                   </option>
//                 ))}
//               </select>
//             </p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import InvoicePreview from "../components/InvoicePreview";
import { generateInvoicePDF } from "../components/generateInvoicePDF";

const API_ORDER_URL = "http://localhost:3000/api/orders";

const TRANG_THAI: Record<number, string> = {
  0: "⏳ Chờ xác nhận",
  1: "✅ Đã xác nhận",
  2: "🚚 Đang giao hàng",
  3: "🎉 Giao thành công",
  4: "❌ Đã hủy",
};

const HINH_THUC_THANH_TOAN: Record<string, string> = {
  cod: "COD",
  momo: "Ví MoMo",
  banking: "Chuyển khoản ngân hàng",
};

interface Order {
  MaHoaDon: number;
  TenKhachHang: string;
  SoDienThoai: string;
  TongGia: number;
  GiamGia: number;
  DiaChi: string;
  HinhThucThanhToan: string;
  TrangThai: number;
  DaThanhToan: number;
  NgayTao: string;
}

export default function AdminOrderPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // 🔄 Lấy danh sách đơn hàng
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

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔁 Cập nhật trạng thái đơn hàng
  const updateStatus = async (orderId: number, newStatus: number) => {
    try {
      const res = await fetch(`${API_ORDER_URL}/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ TrangThai: newStatus }),
      });

      const text = await res.text();
      if (!res.ok) {
        console.error("Lỗi PUT:", res.status, text);
        alert(`❌ Lỗi khi cập nhật: ${text}`);
        return;
      }

      console.log("✅ PUT thành công:", text);
      fetchOrders();
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật trạng thái:", err);
      alert("Không thể cập nhật trạng thái, vui lòng thử lại!");
    }
  };

  if (loading)
    return (
      <p style={{ marginTop: 50, textAlign: "center", fontSize: 18 }}>
        Đang tải dữ liệu...
      </p>
    );

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "'Segoe UI', sans-serif",
        backgroundColor: "#f9fafc",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#007bff",
          marginBottom: "30px",
          letterSpacing: "1px",
        }}
      >
        📦 Quản lý đơn hàng
      </h1>

      <div
        style={{
          overflowX: "auto",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          padding: "20px",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
            minWidth: "1000px",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#007bff",
                color: "#fff",
                height: "50px",
              }}
            >
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Số điện thoại</th>
              <th>Ngày đặt</th>
              <th>Tổng tiền</th>
              <th>Thành tiền</th>
              <th>Thanh toán</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, index) => {
              const isHovered = hoveredRow === o.MaHoaDon;
              return (
                <tr
                  key={o.MaHoaDon}
                  onMouseEnter={() => setHoveredRow(o.MaHoaDon)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    backgroundColor: isHovered
                      ? "#eef6ff"
                      : index % 2 === 0
                      ? "#f8f9fa"
                      : "#ffffff",
                    borderBottom: "1px solid #e9ecef",
                    transition: "background 0.3s",
                  }}
                >
                  <td>#{o.MaHoaDon}</td>
                  <td>{o.TenKhachHang}</td>
                  <td>{o.SoDienThoai}</td>
                  <td>{new Date(o.NgayTao).toLocaleString()}</td>
                  <td style={{ color: "#28a745", fontWeight: "bold" }}>
                    {o.TongGia.toLocaleString()}₫
                  </td>
                  <td style={{ color: "#000", fontWeight: "500" }}>
                    {(o.TongGia - (o.GiamGia || 0)).toLocaleString()}₫
                  </td>
                  <td>{HINH_THUC_THANH_TOAN[o.HinhThucThanhToan]}</td>
                  <td>
                    <select
                      value={o.TrangThai}
                      onChange={(e) =>
                        updateStatus(o.MaHoaDon, Number(e.target.value))
                      }
                      style={{
                        padding: "6px 10px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        backgroundColor: "#f8f9fa",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      {Object.entries(TRANG_THAI).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedOrder(o)}
                      style={{
                        backgroundColor: "#cececeff",
                        color: "blue",
                        border: "none",
                        borderRadius: "1px",
                        padding: "10px 10px",
                        cursor: "pointer",
                        transition: "background 0.3s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#ffffffff")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#efeaeaff")
                      }
                    >
                      👁 Xem Bill
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 🔍 Modal xem hóa đơn */}
      {selectedOrder && (
        <InvoicePreview
          order={selectedOrder}
          onCancel={() => setSelectedOrder(null)}
          onConfirm={() => {
            generateInvoicePDF(selectedOrder);
            setSelectedOrder(null);
          }}
        />
      )}
    </div>
  );
}
