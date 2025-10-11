import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../utils/config";

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number | string;
  HinhAnh: string;
};

export default function EditProductPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [tenSanPham, setTenSanPham] = useState("");
  const [gia, setGia] = useState("");
  const [hinhAnh, setHinhAnh] = useState<File | string | null>(null);
  const [loading, setLoading] = useState(true);

  // Lấy sản phẩm từ API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
        if (!res.ok) throw new Error("Không lấy được sản phẩm");
        const data: Product = await res.json();
        setTenSanPham(data.TenSanPham);
        setGia(String(data.Gia));
        setHinhAnh(data.HinhAnh);
      } catch (err) {
        console.error(err);
        alert("Không thể lấy thông tin sản phẩm");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const getFullImageUrl = (path: string) =>
    path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  // Chọn ảnh mới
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

  // Lưu thay đổi
  const handleSave = async () => {
    if (!tenSanPham || !gia) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("TenSanPham", tenSanPham);
      formData.append("Gia", gia);

      if (hinhAnh && hinhAnh instanceof File) {
        formData.append("HinhAnh", hinhAnh);
      }

      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error("Không thể cập nhật sản phẩm");

      alert("✅ Sản phẩm đã được cập nhật");
      navigate(-1);
    } catch (err) {
      console.error(err);
      alert("❌ Cập nhật sản phẩm thất bại");
    }
  };

  if (loading) return <p style={{ padding: 16 }}>Đang tải...</p>;

  // Inline CSS
  const styles: Record<string, React.CSSProperties> = {
    container: { maxWidth: 500, margin: "0 auto", padding: 16, backgroundColor: "#fff" },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
    label: { fontSize: 16, fontWeight: 500, marginBottom: 6, marginTop: 12 },
    input: {
      width: "100%",
      padding: 10,
      fontSize: 16,
      borderRadius: 6,
      border: "1px solid #ccc",
      backgroundColor: "#f9f9f9",
      marginBottom: 10,
    },
    imageBox: {
      width: 150,
      height: 150,
      borderRadius: 8,
      marginBottom: 10,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#eee",
      overflow: "hidden",
    },
    image: { width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 },
    button: {
      padding: 10,
      borderRadius: 6,
      backgroundColor: "#4ea9ff",
      color: "#fff",
      fontWeight: "bold",
      border: "none",
      cursor: "pointer",
      marginBottom: 16,
    },
    saveBtn: {
      backgroundColor: "#28a745",
      color: "#fff",
      fontWeight: "bold",
      padding: 14,
      borderRadius: 8,
      cursor: "pointer",
      width: "100%",
      marginTop: 20,
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>✏️ Sửa sản phẩm</h2>

      <label style={styles.label}>Hình ảnh chính</label>
      <div style={styles.imageBox}>
        {hinhAnh ? (
          <img
            src={hinhAnh instanceof File ? URL.createObjectURL(hinhAnh) : getFullImageUrl(hinhAnh)}
            alt="Sản phẩm"
            style={styles.image}
          />
        ) : (
          <span>Chưa có ảnh</span>
        )}
      </div>
      <button style={styles.button} onClick={pickImage}>
        Chọn ảnh mới
      </button>

      <label style={styles.label}>Tên sản phẩm</label>
      <input
        style={styles.input}
        value={tenSanPham}
        onChange={(e) => setTenSanPham(e.target.value)}
      />

      <label style={styles.label}>Giá sản phẩm</label>
      <input
        style={styles.input}
        type="number"
        value={gia}
        onChange={(e) => setGia(e.target.value)}
      />

      <button style={styles.saveBtn} onClick={handleSave}>
        💾 Lưu thay đổi
      </button>
    </div>
  );
}
