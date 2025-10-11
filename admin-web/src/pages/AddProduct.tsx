import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils/config";

export default function AddProductPage() {
  const navigate = useNavigate();

  const [tenSanPham, setTenSanPham] = useState("");
  const [maLoaiHang, setMaLoaiHang] = useState("");
  const [soLuong, setSoLuong] = useState("");
  const [moTa, setMoTa] = useState("");
  const [trangThai, setTrangThai] = useState("1");
  const [gia, setGia] = useState("");
  const [hinhAnh, setHinhAnh] = useState<File | null>(null);

  const pickImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      if (input.files && input.files[0]) {
        setHinhAnh(input.files[0]);
      }
    };
    input.click();
  };

  const handleCreate = async () => {
    if (!tenSanPham || !maLoaiHang || !soLuong || !gia) {
      alert("⚠️ Vui lòng điền đầy đủ các trường bắt buộc.");
      return;
    }

    const formData = new FormData();
    formData.append("TenSanPham", tenSanPham);
    formData.append("MaLoaiHang", maLoaiHang);
    formData.append("SoLuong", soLuong);
    formData.append("MoTa", moTa);
    formData.append("TrangThai", trangThai);
    formData.append("Gia", gia);

    if (hinhAnh) formData.append("HinhAnh", hinhAnh);

    try {
      const res = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Không thể thêm sản phẩm");

      const data = await res.json();
      console.log("✅ Thêm thành công:", data);
      alert("✅ Sản phẩm đã được thêm.");
      navigate(-1); // quay lại trang trước
    } catch (err) {
      console.error("❌ Lỗi:", err);
      alert("❌ Không thể thêm sản phẩm.");
    }
  };

  // Inline CSS
  const styles: Record<string, React.CSSProperties> = {
    container: { maxWidth: 500, margin: "0 auto", padding: 16, backgroundColor: "#fff" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
    label: { fontSize: 16, fontWeight: 500, marginTop: 12, marginBottom: 6 },
    input: { width: "100%", padding: 10, fontSize: 16, borderRadius: 6, border: "1px solid #ccc", backgroundColor: "#f9f9f9", marginBottom: 10 },
    imageBox: { width: 150, height: 150, borderRadius: 8, marginBottom: 10, display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#eee" },
    image: { width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 },
    button: { padding: 10, borderRadius: 6, backgroundColor: "#4ea9ff", color: "#fff", fontWeight: "bold", border: "none", cursor: "pointer", marginBottom: 16 },
    select: { width: "100%", padding: 10, fontSize: 16, borderRadius: 6, border: "1px solid #ccc", backgroundColor: "#f9f9f9", marginBottom: 10 },
    saveBtn: { backgroundColor: "#28a745", color: "#fff", fontWeight: "bold", padding: 14, borderRadius: 8, cursor: "pointer", width: "100%", marginTop: 20 },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>➕ Thêm sản phẩm mới</h2>

      <label style={styles.label}>Hình ảnh</label>
      {hinhAnh ? (
        <div style={styles.imageBox}>
          <img src={URL.createObjectURL(hinhAnh)} alt="Hình sản phẩm" style={styles.image} />
        </div>
      ) : (
        <div style={styles.imageBox}>Chưa chọn ảnh</div>
      )}
      <button style={styles.button} onClick={pickImage}>
        Chọn ảnh
      </button>

      <label style={styles.label}>Tên sản phẩm *</label>
      <input style={styles.input} value={tenSanPham} onChange={(e) => setTenSanPham(e.target.value)} />

      <label style={styles.label}>Giá *</label>
      <input style={styles.input} type="number" value={gia} onChange={(e) => setGia(e.target.value)} />

      <label style={styles.label}>Loại hàng *</label>
      <select style={styles.select} value={maLoaiHang} onChange={(e) => setMaLoaiHang(e.target.value)}>
        <option value="">-- Chọn loại hàng --</option>
        <option value="1">Laptop</option>
        <option value="2">PC</option>
        <option value="3">Màn hình</option>
      </select>

      <label style={styles.label}>Số lượng *</label>
      <input style={styles.input} type="number" value={soLuong} onChange={(e) => setSoLuong(e.target.value)} />

      <label style={styles.label}>Mô tả</label>
      <textarea style={{ ...styles.input, height: 80 }} value={moTa} onChange={(e) => setMoTa(e.target.value)} />

      <label style={styles.label}>Trạng thái</label>
      <select style={styles.select} value={trangThai} onChange={(e) => setTrangThai(e.target.value)}>
        <option value="1">Còn hàng</option>
        <option value="0">Hết hàng</option>
      </select>

      <button style={styles.saveBtn} onClick={handleCreate}>
        Lưu sản phẩm
      </button>
    </div>
  );
}
