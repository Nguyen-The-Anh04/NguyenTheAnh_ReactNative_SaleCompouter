import Barcode from "react-barcode";

type Props = {
  order: any;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function InvoicePreview({ order, onConfirm, onCancel }: Props) {
  if (!order) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 10,
          padding: 30,
          width: "400px",
          fontFamily: "Arial, sans-serif",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 10 }}>🛍 THEANH STORE</h2>
        <p style={{ textAlign: "center", fontSize: 12, marginBottom: 20 }}>
          Địa chỉ: 196 Nguyên Thiện Thuật, Mỹ Hào, Hưng Yên <br />
          SĐT: 0964 274 540 | Email: theanhstore@gmail.com
        </p>
        <hr />
        <h3 style={{ textAlign: "center", margin: "10px 0" }}>HÓA ĐƠN BÁN HÀNG</h3>

        <div style={{ fontSize: 13, lineHeight: 1.6 }}>
          <p>Mã hóa đơn: #{order.MaHoaDon}</p>
          <p>Ngày: {new Date(order.NgayTao).toLocaleString()}</p>
          <p>Khách hàng: {order.TenKhachHang}</p>
          <p>SĐT: {order.SoDienThoai}</p>
          <p>Địa chỉ: {order.DiaChi}</p>
          <p>Thanh toán: {order.HinhThucThanhToan}</p>
          <p>Trạng thái: {order.TrangThai}</p>
          <p>
            <b>Tổng tiền:</b> {order.TongGia.toLocaleString()}₫
          </p>
          <p>
            <b>Thành tiền:</b>{" "}
            {(order.TongGia - (order.GiamGia || 0)).toLocaleString()}₫
          </p>
        </div>

        <div style={{ textAlign: "center", marginTop: 15 }}>
          <Barcode value={String(order.MaHoaDon)} width={1.5} height={40} />
        </div>

        <p style={{ textAlign: "center", marginTop: 10, fontSize: 12 }}>
          — Cảm ơn quý khách đã mua hàng tại TheAnh Store —
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <button
            onClick={onCancel}
            style={{
              padding: "6px 12px",
              border: "1px solid #ccc",
              borderRadius: 6,
              backgroundColor: "#eee",
              cursor: "pointer",
            }}
          >
            ❌ Hủy
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: "6px 12px",
              border: "none",
              borderRadius: 6,
              backgroundColor: "#007bff",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            🖨 Xuất PDF
          </button>
        </div>
      </div>
    </div>
  );
}
