import  { useEffect, useState } from "react";
import { Table, Tag, Button, Space, Popconfirm, message, Typography, Card } from "antd";
import { DeleteOutlined, EditOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";

const { Title } = Typography;

// 🧩 Kiểu dữ liệu
interface User {
  id: number;
  username: string;
  email: string;
  role: number; // 1 = admin, 2 = user
  name: string;
}

const API_URL = "http://localhost:3000/api/taikhoan";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Không thể lấy danh sách người dùng");
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err) {
      message.error("Lỗi khi tải dữ liệu người dùng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Xoá thất bại");
      message.success("🗑️ Đã xoá người dùng");
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      message.error("Không thể xoá người dùng");
    }
  };

  const columns = [
    {
      title: "Tên người dùng",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <UserOutlined style={{ color: "#1677ff" }} />
          <strong>{text}</strong>
        </Space>
      ),
    },
    {
      title: "Tài khoản",
      dataIndex: "username",
      key: "username",
      render: (username: string) => (
        <span style={{ color: "#555" }}>@{username}</span>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (email: string) => (
        <Space>
          <MailOutlined />
          <span>{email}</span>
        </Space>
      ),
    },
    {
      title: "Vai trò",
      dataIndex: "role",
      key: "role",
      render: (role: number) =>
        role === 1 ? (
          <Tag color="orange">ADMIN</Tag>
        ) : (
          <Tag color="blue">USER</Tag>
        ),
      align: "center" as const,
    },
    {
      title: "Hành động",
      key: "action",
      align: "center" as const,
      render: (_: any, record: User) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined style={{ color: "#000" }} />}
            onClick={() => (window.location.href = `/users/edit/${record.id}`)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xoá người dùng này?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined style={{ color: "red" }} />}
            >
              Xoá
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <Card style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <Title level={3} style={{ marginBottom: 20 }}>
          👥 Quản lý người dùng
        </Title>

        <Table
          columns={columns}
          dataSource={users}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          bordered
        />
      </Card>
    </div>
  );
}
