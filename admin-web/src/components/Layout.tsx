import { Link, Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { key: "/", label: "Trang chủ" },
    { key: "/orders", label: "Đơn hàng" },
    { key: "/products", label: "Sản phẩm" },
    { key: "/categories", label: "Danh mục" },

    { key: "/users", label: "Người dùng" },
    
    { key: "/settings", label: "Cài đặt" },
  ];

  const containerStyle: React.CSSProperties = {
    display: "flex",
    height: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const sidebarStyle: React.CSSProperties = {
    width: 220,
    backgroundColor: "#1f2937",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "20px 10px",
  };

  const sidebarItemStyle: React.CSSProperties = {
    padding: "12px 15px",
    margin: "5px 0",
    borderRadius: 8,
    textDecoration: "none",
    color: "#fff",
    display: "block",
  };

  const headerStyle: React.CSSProperties = {
    height: 60,
    backgroundColor: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    borderBottom: "1px solid #e5e7eb",
  };

  const contentStyle: React.CSSProperties = {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 20,
    overflowY: "auto",
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 style={{ textAlign: "center", marginBottom: 30 }}>Quản trị viên</h2>
        {menuItems.map((item) => (
          <Link
            key={item.key}
            to={item.key}
            style={{
              ...sidebarItemStyle,
              backgroundColor: currentPath === item.key ? "#374151" : "transparent",
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={headerStyle}>
          <div style={{ fontWeight: "bold" }}>Bảng điều khiển</div>
          <div>Quản trị viên</div>
        </div>

        {/* Outlet hiển thị nội dung */}
        <div style={contentStyle}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
