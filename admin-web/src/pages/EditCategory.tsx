import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_ORDER_URL } from "../utils/config";

export default function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [image, setImage] = useState<File | string | null>(null); // File mới hoặc URL cũ
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu category
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`${API_ORDER_URL}/api/categories/${id}`);
        if (!res.ok) throw new Error("Lỗi tải category");
        const data = await res.json();
        setName(data.TenLoaiHang);
        if (data.Image) setImage(`${API_ORDER_URL}${data.Image}`);
      } catch (err) {
        console.error(err);
        alert("❌ Lỗi tải danh mục");
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  // Chọn ảnh mới
  const pickImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      if (input.files && input.files[0]) setImage(input.files[0]);
    };
    input.click();
  };

  // Lưu category
  const handleSave = async () => {
    if (!name) {
      alert("❌ Nhập tên danh mục");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("TenLoaiHang", name);

      if (image && image instanceof File) {
        formData.append("image", image);
      }

      const res = await fetch(`${API_ORDER_URL}/api/categories/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Server ERROR:", text);
        throw new Error("Lỗi server, xem console");
      }

      const data = await res.json();
      alert(data.message || "✅ Cập nhật thành công");
      navigate(-1);
    } catch (err: any) {
      console.error(err);
      alert("❌ Lỗi cập nhật: " + err.message);
    }
  };

  if (loading) return <p style={{ padding: 16 }}>Đang tải...</p>;

  const styles: Record<string, React.CSSProperties> = {
    container: { maxWidth: 500, margin: "0 auto", padding: 20, backgroundColor: "#fff" },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
    imagePicker: {
      width: 120,
      height: 120,
      borderRadius: 10,
      border: "1px solid #ccc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 20px",
      overflow: "hidden",
      cursor: "pointer",
    },
    image: { width: "100%", height: "100%", objectFit: "cover" },
    input: { width: "100%", padding: 10, fontSize: 16, borderRadius: 8, border: "1px solid #ccc", marginBottom: 20 },
    button: {
      width: "100%",
      backgroundColor: "#55aaff",
      padding: 15,
      borderRadius: 8,
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Chỉnh sửa danh mục</h2>

      <div style={styles.imagePicker} onClick={pickImage}>
        {image ? (
          <img
            src={image instanceof File ? URL.createObjectURL(image) : image}
            alt="Danh mục"
            style={styles.image}
          />
        ) : (
          <span style={{ color: "#999" }}>Chọn ảnh</span>
        )}
      </div>

      <input
        style={styles.input}
        placeholder="Tên danh mục"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div style={styles.button} onClick={handleSave}>
        Lưu
      </div>
    </div>
  );
}
