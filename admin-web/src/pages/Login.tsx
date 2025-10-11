import { useState } from "react";

const API_BASE = "http://localhost:3000";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/api/taikhoan/login?TenTaiKhoan=${encodeURIComponent(
          username
        )}&Matkhau=${encodeURIComponent(password)}`
      );
      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Sai thông tin đăng nhập");
        return;
      }

      const user = data.user;
      localStorage.setItem("user", JSON.stringify(user));

      if (user.loaiTaiKhoan === 1) {
        window.location.href = "/Dashboard";
      } else {
        alert("Tài khoản này không có quyền quản trị!");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối server");
    }
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const boxStyle: React.CSSProperties = {
    backgroundColor: "#fff",
    padding: "40px 50px",
    borderRadius: 10,
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    width: 320,
    display: "flex",
    flexDirection: "column",
  };

  const inputStyle: React.CSSProperties = {
    padding: "12px 15px",
    marginBottom: 20,
    border: "1px solid #ccc",
    borderRadius: 8,
    fontSize: 14,
  };

  const buttonStyle: React.CSSProperties = {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    fontSize: 16,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  };

  const buttonHoverStyle: React.CSSProperties = {
    backgroundColor: "#0056b3",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={{ textAlign: "center", marginBottom: 30, color: "#333" }}>
          Đăng nhập quản trị
        </h2>
        <input
          style={inputStyle}
          placeholder="Tên đăng nhập"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={inputStyle}
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          style={buttonStyle}
          onMouseOver={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor =
              buttonHoverStyle.backgroundColor!)
          }
          onMouseOut={(e) =>
            ((e.target as HTMLButtonElement).style.backgroundColor =
              buttonStyle.backgroundColor!)
          }
          onClick={handleLogin}
        >
          Đăng nhập
        </button>
      </div>
    </div>
  );
}
