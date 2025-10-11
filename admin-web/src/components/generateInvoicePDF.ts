import jsPDF from "jspdf";
import "jspdf-autotable";
import JsBarcode from "jsbarcode";

// 🧾 Hàm xuất PDF
export const generateInvoicePDF = (order: any) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5", // hóa đơn nhỏ gọn
  });

  // Font tiếng Việt
  doc.setFont("helvetica", "normal");

  // 🏪 Header
  doc.setFontSize(14);
  doc.text("THEANH STORE", 74, 15, { align: "center" });
  doc.setFontSize(9);
  doc.text(
    " Địa chỉ: 196 Nguyên Thiện Thuật, Mỹ Hào, Hưng Yên",
    74,
    20,
    { align: "center" }
  );
  doc.text("SĐT: 0964 274 540 | Email: theanhstore@gmail.com", 74, 24, {
    align: "center",
  });

  doc.line(10, 26, 140, 26);

  // 🧾 Thông tin đơn hàng
  doc.setFontSize(10);
  const startY = 32;
  const lines = [
    `Mã hóa đơn: #${order.MaHoaDon}`,
    `Ngày: ${new Date(order.NgayTao).toLocaleString()}`,
    `Khách hàng: ${order.TenKhachHang}`,
    `Số điện thoại: ${order.SoDienThoai}`,
    `Địa chỉ: ${order.DiaChi}`,
    `Thanh toán: ${order.HinhThucThanhToan}`,
    `Trạng thái: ${order.TrangThai}`,
  ];

  lines.forEach((text, i) => {
    doc.text(text, 14, startY + i * 6);
  });

  // 💰 Tổng tiền
  const yTotal = startY + lines.length * 6 + 6;
  doc.setFontSize(11);
  doc.text(`Tổng tiền: ${order.TongGia.toLocaleString()}₫`, 14, yTotal);
  doc.text(
    `Thành tiền: ${(order.TongGia - (order.GiamGia || 0)).toLocaleString()}₫`,
    14,
    yTotal + 6
  );

  // 🏷 Mã vạch (dạng ảnh)
  const canvas = document.createElement("canvas");
  JsBarcode(canvas, String(order.MaHoaDon), { width: 1.5, height: 30 });
  const barcodeImg = canvas.toDataURL("image/png");
  doc.addImage(barcodeImg, "PNG", 40, yTotal + 15, 60, 20);

  // 🧡 Footer
  doc.setFontSize(9);
  doc.text(
    "— Cảm ơn quý khách đã mua hàng tại TheAnh Store —",
    74,
    yTotal + 45,
    { align: "center" }
  );

  // 💾 Xuất file
  doc.save(`HoaDon_${order.MaHoaDon}.pdf`);
};
