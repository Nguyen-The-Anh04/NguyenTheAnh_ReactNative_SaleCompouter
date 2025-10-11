import { useEffect, useState } from "react";

// Kiểu dữ liệu
type User = {
  id: number;
  username: string;
  email: string;
  role: number; // 1 = admin, 2 = user
  name: string;
};

// URL API (bạn thay đúng địa chỉ backend nhé)
const API_URL = "http://localhost:3000/api/taikhoan";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Không thể lấy danh sách người dùng");
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || "Đã có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xoá người dùng này?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Xoá thất bại");
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: any) {
      alert(err.message || "Xoá thất bại");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>👥 Quản lý người dùng</h2>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {users.map((user) => (
        <div key={user.id} style={styles.userBox}>
          <div style={styles.rowBetween}>
            <div style={styles.name}>{user.name}</div>
            <div
              style={{
                ...styles.role,
                backgroundColor: user.role === 1 ? "#FF9800" : "#2196F3",
              }}
            >
              {user.role === 1 ? "ADMIN" : "USER"}
            </div>
          </div>
          <div style={styles.info}>📧 {user.email}</div>
          <div style={styles.info}>👤 {user.username}</div>

          <div style={styles.actions}>
            <button style={styles.action}>✏️</button>
            <button style={styles.action} onClick={() => handleDelete(user.id)}>
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// Inline CSS
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: 20,
    backgroundColor: "#fff",
    minHeight: "100vh",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  userBox: {
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    border: "1px solid #ddd",
  },
  name: {
    fontSize: 18,
    fontWeight: 600,
    color: "#333",
  },
  info: {
    marginTop: 4,
    color: "#555",
    fontSize: 14,
  },
  rowBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  role: {
    padding: "4px 10px",
    borderRadius: 20,
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    textTransform: "uppercase",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  action: {
    fontSize: 18,
    marginLeft: 12,
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
  },
};
