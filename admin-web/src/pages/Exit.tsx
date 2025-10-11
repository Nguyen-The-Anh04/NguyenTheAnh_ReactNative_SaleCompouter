// import React from "react";  <-- Xóa dòng này
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function ExitScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = () => {
      localStorage.removeItem("userToken");
      localStorage.removeItem("isAdmin");

      navigate("/dashboard"); // 👉 Quay về trang người dùng
    };

    logout();
  }, [navigate]);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
    }}>
      <div className="spinner" style={{
        width: 50,
        height: 50,
        border: "6px solid #f3f3f3",
        borderTop: "6px solid #2196F3",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }} />
      <p style={{ marginTop: 12, fontSize: 16, color: "#555" }}>Đang đăng xuất...</p>

      {/* CSS animation inline */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
