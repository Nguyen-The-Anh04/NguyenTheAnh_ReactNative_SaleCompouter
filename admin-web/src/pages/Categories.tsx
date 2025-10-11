import { useEffect, useState } from "react";

type Category = {
  MaLoaiHang: string;
  TenLoaiHang: string;
  HinhAnh?: string | null;
};

const API_URL = "http://localhost:3000"; // 👉 sửa lại theo IP backend của bạn nếu cần

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/api/categories`);
      const data: Category[] = await res.json();

      // Gắn full URL cho ảnh
      const dataWithImage = data.map((cat) => ({
        ...cat,
        HinhAnh: cat.HinhAnh ? `${API_URL}${cat.HinhAnh}` : null,
      }));

      // Lọc duy nhất theo Tên
      const uniqueMap = new Map<string, Category>();
      dataWithImage.forEach((cat) => {
        if (!uniqueMap.has(cat.TenLoaiHang)) {
          uniqueMap.set(cat.TenLoaiHang, cat);
        }
      });

      setCategories(Array.from(uniqueMap.values()));
    } catch (err) {
      alert("❌ Lỗi tải danh mục");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    const confirm = window.confirm("Bạn có chắc muốn xoá danh mục này?");
    if (!confirm) return;

    try {
      const res = await fetch(`${API_URL}/api/categories/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      alert(data.message);
      fetchCategories();
    } catch (err) {
      alert("❌ Lỗi xoá danh mục");
    }
  };

  const handleEdit = (id: string) => {
    window.location.href = `/categories/edit/${id}`; // 👉 Hoặc dùng useNavigate nếu dùng react-router
  };

  const handleAdd = () => {
    window.location.href = `/categories/add`;
  };

  if (loading)
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h3>⏳ Đang tải danh mục...</h3>
      </div>
    );

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📂 Quản lý danh mục</h2>

      <div>
        {categories.map((item) => (
          <div key={item.MaLoaiHang} style={styles.item}>
            {item.HinhAnh ? (
              <img src={item.HinhAnh} alt="img" style={styles.image} />
            ) : (
              <div style={{ ...styles.image, backgroundColor: "#ccc" }} />
            )}

            <div style={styles.name}>{item.TenLoaiHang}</div>

            <div style={styles.actions}>
              <button style={styles.icon} onClick={() => handleEdit(item.MaLoaiHang)}>
                ✏️
              </button>
              <button style={styles.icon} onClick={() => handleDelete(item.MaLoaiHang)}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      <button style={styles.addBtn} onClick={handleAdd}>
        ➕ Thêm danh mục
      </button>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
    backgroundColor: "#fff",
    minHeight: "100vh",
    position: "relative",
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    display: "flex",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    padding: 12,
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 12,
    borderRadius: 6,
    objectFit: "cover",
  },
  name: {
    flex: 1,
    fontSize: 16,
  },
  actions: {
    display: "flex",
    gap: 12,
  },
  icon: {
    backgroundColor: "transparent",
    border: "none",
    fontSize: 18,
    cursor: "pointer",
  },
  addBtn: {
    position: "fixed",
    bottom: 30,
    right: 30,
    backgroundColor: "#2196F3",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    fontSize: 16,
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
};
