import React, { useState } from "react";

const SERVER_URL = "http://localhost:3000"; // 🔁 Đổi IP nếu cần

export default function AddCategory() {
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); // hiển thị trước
    }
  };

  const handleSave = async () => {
    if (!name) {
      alert("❌ Nhập tên danh mục");
      return;
    }

    const formData = new FormData();
    formData.append("MaLoaiHang", Date.now().toString());
    formData.append("TenLoaiHang", name);
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${SERVER_URL}/api/categories`, {
        method: "POST",
        body: formData,
      });
     const data = await res.json();
alert(data.message || "✅ Thêm danh mục thành công");

      window.history.back(); // hoặc dùng navigate nếu có react-router
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi khi thêm danh mục");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Thêm danh mục</h2>

      <div style={styles.imagePicker}>
        <label htmlFor="image-upload" style={{ cursor: "pointer" }}>
          {preview ? (
            <img src={preview} alt="preview" style={styles.image} />
          ) : (
            <span style={{ color: "#999" }}>Chọn ảnh</span>
          )}
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{ display: "none" }}
        />
      </div>

      <input
        type="text"
        placeholder="Tên danh mục"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleSave} style={styles.button}>
        Tiếp tục
      </button>
    </div>
  );
}

// CSS-in-JS styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: 400,
    margin: "0 auto",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  imagePicker: {
    width: 100,
    height: 100,
    borderRadius: "50%",
    border: "1px solid #ccc",
    margin: "0 auto 20px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 20,
    border: "1px solid #ccc",
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    width: "100%",
    padding: 14,
    backgroundColor: "#55aaff",
    color: "#fff",
    fontWeight: "bold",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },
};
