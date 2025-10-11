import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaStar, FaChartBar, FaSignOutAlt } from "react-icons/fa";
import { MdCategory, MdAssignment } from "react-icons/md";
import { AiFillShop } from "react-icons/ai";
import { IoMdChatbubbles } from "react-icons/io";

const features = [
  { label: "Người dùng", icon: <FaUserCircle />, route: "/users" },
  { label: "Danh mục", icon: <MdCategory />, route: "/categories" },
  { label: "Sản phẩm", icon: <AiFillShop />, route: "/products" },
  { label: "Đơn hàng", icon: <MdAssignment />, route: "/orders" },
  { label: "Đánh giá", icon: <FaStar />, route: "/ratings" },
  { label: "Bình luận", icon: <IoMdChatbubbles />, route: "/comments" },
  { label: "Biểu đồ", icon: <FaChartBar />, route: "/chart" },
  { label: "Thoát", icon: <FaSignOutAlt />, route: "/login" },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const containerStyle: React.CSSProperties = {
    padding: 20,
    backgroundColor: "#fff",
    minHeight: "calc(100vh - 60px)",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  };

  const gridStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
  };

  const cardStyle: React.CSSProperties = {
    width: "23%",
    aspectRatio: "1 / 1",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    marginBottom: 20,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  };

  const iconStyle: React.CSSProperties = {
    fontSize: 28,
    marginBottom: 10,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 500,
    textAlign: "center",
  };

  const handleHover = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 12px rgba(0,0,0,0.2)";
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.transform = "none";
    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>ADMIN</h2>
      <div style={gridStyle}>
        {features.map((item, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() => navigate(item.route)}
            onMouseOver={handleHover}
            onMouseOut={handleLeave}
          >
            <div style={iconStyle}>{item.icon}</div>
            <div style={labelStyle}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
