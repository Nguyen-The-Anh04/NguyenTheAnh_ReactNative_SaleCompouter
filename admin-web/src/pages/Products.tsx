import { useEffect, useState } from "react";

type Product = {
  MaSanPham: number;
  TenSanPham: string;
  Gia: number | string;
  HinhAnh: string;
  HinhAnhPhu?: string[];
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const getFullImageUrl = (path: string) => {
    if (!path) return "";
    return path.startsWith("http") ? path : `http://localhost:3000/${path}`;
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/products");
      if (!response.ok) throw new Error("Lỗi khi lấy sản phẩm từ server");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("❌ Lỗi khi lấy sản phẩm:", error);
      alert("Không thể lấy danh sách sản phẩm từ server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    const confirm = window.confirm("Bạn có chắc chắn muốn xoá sản phẩm này?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Không thể xoá sản phẩm");
      setProducts((prev) => prev.filter((item) => item.MaSanPham !== id));
      alert("✅ Đã xoá sản phẩm!");
    } catch (error) {
      console.error("❌ Lỗi xoá sản phẩm:", error);
      alert("❌ Xảy ra lỗi khi xoá sản phẩm");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📦 Quản lý sản phẩm</h2>

      {loading ? (
        <p>Đang tải sản phẩm...</p>
      ) : (
        <div>
          {products.map((item) => (
            <div key={item.MaSanPham} style={styles.item}>
              <img
                src={
                  item.HinhAnhPhu && item.HinhAnhPhu.length > 0
                    ? getFullImageUrl(item.HinhAnhPhu[0])
                    : getFullImageUrl(item.HinhAnh)
                }
                alt={item.TenSanPham}
                style={styles.image}
              />
              <div style={{ flex: 1 }}>
                <div style={styles.name}>{item.TenSanPham}</div>
                <div style={styles.price}>
                  {Number(item.Gia).toLocaleString()}₫
                </div>
              </div>
              <button
                style={styles.iconBtn}
                onClick={() =>
                  (window.location.href = `/products/edit/${item.MaSanPham}`)
                }
              >
                ✏️
              </button>
              <button
                style={{ ...styles.iconBtn, marginLeft: 8 }}
                onClick={() => handleDelete(item.MaSanPham)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        style={styles.addBtn}
        onClick={() => (window.location.href = "/products/add")}
      >
        + Thêm sản phẩm
      </button>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  item: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginRight: 10,
    objectFit: "cover",
  },
  name: {
    fontSize: 16,
    fontWeight: 500,
  },
  price: {
    fontSize: 14,
    color: "#2196F3",
  },
  iconBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: 18,
  },
  addBtn: {
    backgroundColor: "#4ea9ff",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: 8,
    fontWeight: "bold",
    border: "none",
    marginTop: 12,
    cursor: "pointer",
  },
};
